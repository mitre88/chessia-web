import type { Viewport } from "next";
import type { ReactNode } from "react";
import { fonts } from "@/lib/fonts";
import "@/app/globals.css";

export const viewport: Viewport = { themeColor: "#0A0A0A", colorScheme: "dark" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={fonts}>
      <body>{children}</body>
    </html>
  );
}
