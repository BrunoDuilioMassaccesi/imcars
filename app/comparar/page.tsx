"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Search, ArrowLeftRight, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Vehicle } from "@/types";
import { toTitleCase } from "@/lib/format";

function VehicleSelector({
  label,
  selected,
  vehicles,
  excludeId,
  onSelect,
}: {
  label: string;
  selected: Vehicle | null;
  vehicles: Vehicle[];
  excludeId?: string;
  onSelect: (v: Vehicle | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = vehicles
    .filter(v => v.id !== excludeId)
    .filter(v => `${v.brand} ${v.model}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <div ref={ref} className="relative">
      {selected ? (
        <div className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden">
          <div className="relative h-36 sm:h-44 bg-zinc-800">
            {selected.photos[0] ? (
              <Image src={selected.photos[0]} alt={`${selected.brand} ${selected.model}`} fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-700">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" /><rect width="13" height="9" x="9" y="11" rx="1" /><circle cx="11.5" cy="20.5" r=".5" /><circle cx="19.5" cy="20.5" r=".5" />
                </svg>
              </div>
            )}
            <button
              onClick={() => onSelect(null)}
              className="absolute top-2 right-2 w-7 h-7 bg-black/70 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-colors"
              aria-label="Quitar selección"
            >
              <X size={13} />
            </button>
            <div className="absolute bottom-2 left-2">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-black/70 text-gray-300">{label}</span>
            </div>
          </div>
          <div className="p-4">
            <p className="text-white font-bold leading-tight">{selected.brand} {selected.model}</p>
            <p className="text-gray-400 text-sm mt-0.5">{selected.year} · {selected.km.toLocaleString("es-AR")} km</p>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="w-full bg-zinc-900 border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center gap-3 hover:border-red-500/40 transition-colors group"
        >
          <div className="w-12 h-12 rounded-full border-2 border-dashed border-white/10 group-hover:border-red-500/40 flex items-center justify-center text-gray-600 group-hover:text-red-500 transition-colors">
            <ChevronDown size={20} />
          </div>
          <div className="text-center">
            <p className="text-gray-300 text-sm font-medium">{label}</p>
            <p className="text-gray-600 text-xs mt-0.5">Tocá para seleccionar</p>
          </div>
        </button>
      )}

      {open && (
        <div className="absolute top-full mt-2 left-0 right-0 z-50 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-3 border-b border-white/5">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                autoFocus
                className="w-full bg-zinc-800 rounded-xl pl-8 pr-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none"
                placeholder="Buscar marca o modelo..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto">
            {filtered.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-8">Sin resultados</p>
            ) : (
              filtered.map(v => (
                <button
                  key={v.id}
                  onClick={() => { onSelect(v); setOpen(false); setSearch(""); }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 transition-colors text-left border-b border-white/5 last:border-0"
                >
                  <div className="w-12 h-9 rounded-lg bg-zinc-800 overflow-hidden shrink-0">
                    {v.photos[0] && (
                      <Image src={v.photos[0]} alt="" width={48} height={36} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium">{toTitleCase(v.brand)} {toTitleCase(v.model)}</p>
                    <p className="text-gray-500 text-xs">{v.year} · {v.km.toLocaleString("es-AR")} km</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const ROWS: { label: string; getValue: (v: Vehicle) => string }[] = [
  { label: "Precio",       getValue: v => v.price ? `${v.currency === "USD" ? "USD" : "$"} ${v.price.toLocaleString("es-AR")}` : "Consultar" },
  { label: "Año",          getValue: v => String(v.year) },
  { label: "Kilometraje",  getValue: v => `${v.km.toLocaleString("es-AR")} km` },
  { label: "Condición",    getValue: v => v.condition === "nuevo" ? "Nuevo" : "Usado" },
  { label: "Combustible",  getValue: v => v.fuel ? v.fuel.charAt(0).toUpperCase() + v.fuel.slice(1) : "—" },
  { label: "Transmisión",  getValue: v => v.transmission ? v.transmission.charAt(0).toUpperCase() + v.transmission.slice(1) : "—" },
  { label: "Motor",        getValue: v => v.engine ?? "—" },
  { label: "Puertas",      getValue: v => v.doors ? String(v.doors) : "—" },
  { label: "Color",        getValue: v => v.color ?? "—" },
];

export default function CompararPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [a, setA] = useState<Vehicle | null>(null);
  const [b, setB] = useState<Vehicle | null>(null);

  useEffect(() => {
    fetch("/api/vehicles")
      .then(r => r.json())
      .then(d => setVehicles(Array.isArray(d) ? d : []));
  }, []);

  const bothSelected = a !== null && b !== null;

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        {/* Header */}
        <div className="bg-zinc-900/50 border-b border-white/10 py-10 px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-2">Herramienta</p>
            <h1 className="text-4xl sm:text-5xl font-black text-white">Comparar vehículos</h1>
            <p className="text-gray-400 mt-3 text-lg">Seleccioná dos autos y comparalos lado a lado.</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-10">
          {/* Selectors */}
          <div className="grid grid-cols-2 gap-3 sm:gap-5 mb-10 relative">
            <VehicleSelector label="Auto 1" vehicles={vehicles} selected={a} onSelect={setA} excludeId={b?.id} />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-zinc-950 border border-white/10 rounded-full flex items-center justify-center pointer-events-none">
              <ArrowLeftRight size={13} className="text-gray-600" />
            </div>
            <VehicleSelector label="Auto 2" vehicles={vehicles} selected={b} onSelect={setB} excludeId={a?.id} />
          </div>

          {/* Empty state */}
          {!bothSelected && (
            <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl">
              <ArrowLeftRight size={40} className="mx-auto mb-4 text-zinc-700" />
              <p className="text-gray-500 text-sm">
                {!a && !b ? "Seleccioná los dos autos para ver la comparación" : "Seleccioná el segundo auto para comparar"}
              </p>
            </div>
          )}

          {/* Comparison table */}
          {bothSelected && (
            <div className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden">
              {/* Column headers */}
              <div className="grid grid-cols-3 border-b border-white/10 bg-zinc-900/80">
                <div className="p-4 border-r border-white/10" />
                {[a, b].map((v, i) => (
                  <div key={i} className={`p-4 text-center ${i === 0 ? "border-r border-white/10" : ""}`}>
                    <p className="text-white font-bold text-sm sm:text-base leading-tight">{toTitleCase(v.brand)} {toTitleCase(v.model)}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{v.year}</p>
                  </div>
                ))}
              </div>

              {/* Data rows */}
              {ROWS.map((row, i) => {
                const valA = row.getValue(a);
                const valB = row.getValue(b);
                const same = valA === valB;
                return (
                  <div
                    key={row.label}
                    className={`grid grid-cols-3 border-b border-white/5 last:border-0 ${i % 2 !== 0 ? "bg-white/[0.02]" : ""}`}
                  >
                    <div className="px-4 py-3.5 border-r border-white/10 flex items-center">
                      <p className="text-gray-400 text-xs sm:text-sm font-medium">{row.label}</p>
                    </div>
                    <div className={`px-4 py-3.5 text-center border-r border-white/10 flex items-center justify-center ${same ? "text-gray-500" : "text-white"}`}>
                      <p className="text-xs sm:text-sm font-semibold capitalize">{valA}</p>
                    </div>
                    <div className={`px-4 py-3.5 text-center flex items-center justify-center ${same ? "text-gray-500" : "text-white"}`}>
                      <p className="text-xs sm:text-sm font-semibold capitalize">{valB}</p>
                    </div>
                  </div>
                );
              })}

              {/* Footer CTA */}
              <div className="grid grid-cols-3 bg-zinc-900/60 border-t border-white/10">
                <div className="p-4 border-r border-white/10" />
                {[a, b].map((v, i) => (
                  <div key={i} className={`p-4 flex justify-center ${i === 0 ? "border-r border-white/10" : ""}`}>
                    <Link
                      href={`/catalogo/${v.id}`}
                      className="text-xs font-semibold text-red-500 hover:text-red-400 transition-colors"
                    >
                      Ver publicación →
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
