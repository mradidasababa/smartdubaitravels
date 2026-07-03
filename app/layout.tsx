import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Dubai Travels | Visa, Tours, Hajj & Umrah Services",
  description:
    "Smart Dubai Travel & Tourism Pvt. Ltd. is a trusted travel agency in Sialkot, Pakistan offering Dubai visas, UAE visas, Hajj & Umrah packages, air ticketing, hotel reservations and holiday packages.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}