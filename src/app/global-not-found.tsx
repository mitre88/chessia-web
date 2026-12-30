import type { Metadata } from "next";
import { fonts } from "@/lib/fonts";
import "@/app/globals.css";

export const metadata: Metadata = { title: "Page not found | ChessIA", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="en" className={fonts}>
      <body>
        <main className="lost">
          <img src="/img/king-black.webp" width={384} height={384} alt="" />
          <h1>This square is empty.</h1>
          <p>
            The page doesn’t exist. <a href="/">Go to ChessIA</a> or <a href="/support">get support</a>.
          </p>
          <p lang="es">
            La página no existe. <a href="/es">Ir a ChessIA</a> o <a href="/es/support">pedir soporte</a>.
          </p>
        </main>
      </body>
    </html>
  );
}
