import "../globals.css";
import type { Metadata } from "next";
import { hideFromSearch } from "@/lib/data";

export const metadata: Metadata = { title: "Sonia Beauty Studio", icons: { icon: "/favicon.svg" }, robots: hideFromSearch ? { index: false, follow: false } : undefined };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
