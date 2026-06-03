"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-red-500 via-orange-400 to-yellow-400 p-0.5">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <span className="text-xs font-black text-red-500 tracking-tight">IM</span>
              </div>
            </div>
            <span className="text-white font-black text-xl tracking-wider">
              IM<span className="text-red-500">CARS</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Inicio</Link>
            <Link href="/catalogo" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Catálogo</Link>
            <Link href="/comparar" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Comparar</Link>
            <Link href="/#servicios" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Servicios</Link>
            <Link href="/vender" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Vender</Link>
            <Link href="/#contacto" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Contacto</Link>
            <Link
              href="/catalogo"
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors"
            >
              Ver autos
            </Link>
          </div>

          <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-black/95 border-t border-white/10 px-4 py-4 flex flex-col gap-4">
          <Link href="/" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>Inicio</Link>
          <Link href="/catalogo" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>Catálogo</Link>
          <Link href="/comparar" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>Comparar</Link>
          <Link href="/#servicios" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>Servicios</Link>
          <Link href="/vender" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>Vender</Link>
          <Link href="/#contacto" className="text-gray-300 hover:text-white text-sm font-medium" onClick={() => setOpen(false)}>Contacto</Link>
        </div>
      )}
    </nav>
  );
}
