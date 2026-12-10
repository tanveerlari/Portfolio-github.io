import type { Metadata } from "next";
import { Inter, Italianno } from "next/font/google";
import "./globals.css";

import CursorGlow from "./components/landing/CursorGlow";
import ContactModal from "./components/landing/ContactModal";
import { ContactModalProvider } from "./components/landing/ContactModalContext";

const inter = Inter({ subsets: ["latin"] });

const italianno = Italianno({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-italianno",
});

export const metadata: Metadata = {
  title: "Kaizennic — Smart CRM for Modern Businesses",
  description:
    "Capture leads, automate follow-ups, and build stronger customer relationships — all in one powerful CRM platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${italianno.variable} bg-white text-slate-900`}
      >
        <ContactModalProvider>
          <CursorGlow />
          {children}
          <ContactModal />
        </ContactModalProvider>
      </body>
    </html>
  );
}