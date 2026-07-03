import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Dubai Travels | Visa, Tours, Hajj & Umrah Services",
  description:
    "Smart Dubai Travels offers visa services, air ticket assistance, Dubai tours, Pakistan tours, Hajj, Umrah, hotel booking and travel support.",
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