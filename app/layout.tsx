import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BarangayLink — Shop local, grow together",
  description: "Your neighborhood marketplace for local stores and makers.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
