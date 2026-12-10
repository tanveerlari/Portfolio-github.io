import React from "react";
import { useCart } from "./CartContext";

function Toast() {
  const { toastMessage } = useCart();

  // message khaali ho toh kuch render hi mat karo
  if (!toastMessage) return null;

  return (
    <div className="toast">
      {toastMessage}
    </div>
  );
}

export default Toast;