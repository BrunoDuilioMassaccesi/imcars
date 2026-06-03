import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IMCARS — Concesionario Multimarca | Lomas de Zamora",
  description: "Compra, venta y consignaciones de vehículos en Lomas de Zamora, Buenos Aires. Encontrá tu próximo auto en IMCARS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-zinc-950 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
