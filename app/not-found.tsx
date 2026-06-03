import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">Error 404</p>
        <h1 className="text-8xl sm:text-9xl font-black text-white leading-none mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-3">Página no encontrada</h2>
        <p className="text-gray-400 mb-10 max-w-sm mx-auto leading-relaxed">
          Lo que buscás no está por acá. Puede que haya sido removido o que la dirección sea incorrecta.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
          >
            <ArrowLeft size={18} />
            Volver al inicio
          </Link>
          <Link
            href="/catalogo"
            className="inline-flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-white px-6 py-3 rounded-full font-semibold transition-colors"
          >
            <Search size={18} />
            Ver catálogo
          </Link>
        </div>
      </div>
    </div>
  );
}
