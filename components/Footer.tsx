import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";

export default function Footer() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER ?? "";

  return (
    <footer className="bg-black border-t border-white/10 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-red-500 via-orange-400 to-yellow-400 p-0.5">
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <span className="text-xs font-black text-red-500 tracking-tight">IM</span>
                </div>
              </div>
              <span className="text-white font-black text-xl tracking-wider">
                IM<span className="text-red-500">CARS</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Concesionario multimarca en Lomas de Zamora. Compra, venta y consignaciones con la mejor atención.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Navegación</h4>
            <ul className="space-y-2">
              {[["Inicio", "/"], ["Catálogo", "/catalogo"], ["Servicios", "/#servicios"], ["Contacto", "/#contacto"]].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-gray-400 hover:text-white text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-widest">Contacto</h4>
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
              <MapPin size={16} className="text-red-500 shrink-0" />
              <span>Lomas de Zamora, Buenos Aires</span>
            </div>
            {waNumber && (
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-green-400 text-sm transition-colors"
              >
                <MessageCircle size={16} className="text-green-500 shrink-0" />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-gray-600 text-xs">
          © {new Date().getFullYear()} IMCARS — Todos los derechos reservados
        </div>
      </div>
    </footer>
  );
}
