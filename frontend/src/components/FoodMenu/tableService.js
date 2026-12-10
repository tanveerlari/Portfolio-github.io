// src/tableService.js
import { db } from "./firebase";
import {
  doc,
  setDoc,
  getDoc,
  onSnapshot,
  collection,
  addDoc,
} from "firebase/firestore";

const TABLES_COLLECTION = "tables";
const BILLING_HISTORY_COLLECTION = "billingHistory";

// Real-time listener — sabhi tables ki current status
export function listenToTables(tableNumbers, callback) {
  return onSnapshot(collection(db, TABLES_COLLECTION), (snapshot) => {
    const tableMap = {};
    snapshot.docs.forEach((docSnap) => {
      tableMap[docSnap.id] = docSnap.data();
    });

    const fullList = tableNumbers.map((num) => {
      const key = String(num);
      return tableMap[key]
        ? { tableNumber: num, ...tableMap[key] }
        : { tableNumber: num, status: "available", items: [], totalPrice: 0 };
    });

    callback(fullList);
  });
}

// Order place hote hi table ko "occupied" mark karo
export async function setTableOccupied(tableNumber, orderId, items, totalPrice, customerEmail) {
  if (!tableNumber) return;
  await setDoc(doc(db, TABLES_COLLECTION, String(tableNumber)), {
    status: "occupied",
    orderId,
    items,
    totalPrice,
    customerEmail, 
    updatedAt: new Date().toISOString(),
  });
}

// Staff order "served" mark kare to table "payment pending" ho jaye
export async function setTablePendingPayment(tableNumber) {
  if (!tableNumber) return;
  const tableRef = doc(db, TABLES_COLLECTION, String(tableNumber));
  const snap = await getDoc(tableRef);
  if (snap.exists()) {
    await setDoc(tableRef, { ...snap.data(), status: "pending" }, { merge: true });
  }
}

// Payment received — billing history mein save karo, table free karo
export async function markTablePaid(tableNumber) {
  const tableRef = doc(db, TABLES_COLLECTION, String(tableNumber));
  const snap = await getDoc(tableRef);
  if (!snap.exists()) return;

  const data = snap.data();

  await addDoc(collection(db, BILLING_HISTORY_COLLECTION), {
    tableNumber,
    items: data.items || [],
    totalPrice: data.totalPrice || 0,
    paidAt: new Date().toISOString(),
  });

  // also record customer order history if email present
  if (data.customerEmail) {
    await addDoc(collection(db, "orderHistory"), {
      customerEmail: data.customerEmail,
      items: data.items || [],
      totalPrice: data.totalPrice || 0,
      tableNumber,
      status: "paid",
      createdAt: new Date().toISOString(),
    });
  }

  // clear the table and reset fields
  await setDoc(
    tableRef,
    {
      status: "available",
      orderId: null,
      items: [],
      totalPrice: 0,
      customerEmail: null,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
}


// Real-time billing history listener
export function listenToBillingHistory(callback) {
  return onSnapshot(collection(db, BILLING_HISTORY_COLLECTION), (snapshot) => {
    const history = snapshot.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => new Date(b.paidAt) - new Date(a.paidAt));
    callback(history);
  });
}