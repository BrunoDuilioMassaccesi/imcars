"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import VehicleCard from "@/components/VehicleCard";
import { Vehicle, VehicleFilters } from "@/types";

const currentYear = new Date().getFullYear();

export default function CatalogoPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filters, setFilters] = useState<VehicleFilters>({});
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  const fetchVehicles = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.brand) params.set("brand", filters.brand);
    if (filters.condition) params.set("condition", filters.condition);
    if (filters.year_min) params.set("year_min", String(filters.year_min));
    if (filters.year_max) params.set("year_max", String(filters.year_max));
    if (filters.km_max) params.set("km_max", String(filters.km_max));
    if (filters.price_min) params.set("price_min", String(filters.price_min));
    if (filters.price_max) params.set("price_max", String(filters.price_max));
    if (search) params.set("search", search);
    params.set("sort", sort);

    const res = await fetch(`/api/vehicles?${params.toString()}`);
    const data = await res.json();
    setVehicles(Array.isArray(data) ? data : []);
    setLoading(false);
  }, [filters, search, sort]);

  useEffect(() => {
    const t = setTimeout(fetchVehicles, 300);
    return () => clearTimeout(t);
  }, [fetchVehicles]);

  function clearFilters() {
    setFilters({});
    setSearch("");
  }

  const hasFilters = Object.keys(filters).some(k => filters[k as keyof VehicleFilters]) || search;

  const inputClass = "w-full bg-zinc-800 border border-white/10 rounded-xl px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors";

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        {/* Header */}
        <div className="bg-zinc-900/50 border-b border-white/10 py-10 px-4">
          <div className="max-w-7xl mx-auto">
            <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-2">Explorar</p>
            <h1 className="text-4xl sm:text-5xl font-black text-white">Catálogo de vehículos</h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Search + filter toggle */}
          <div className="flex gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                className="w-full bg-zinc-800 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                placeholder="Buscar por marca o modelo..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select
              className="bg-zinc-800 border border-white/10 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-red-500 transition-colors"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="newest">Más reciente</option>
              <option value="price_asc">Precio: menor a mayor</option>
              <option value="price_desc">Precio: mayor a menor</option>
              <option value="year_desc">Año: más nuevo</option>
              <option value="year_asc">Año: más antiguo</option>
            </select>
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                filtersOpen || hasFilters
                  ? "bg-red-600 border-red-600 text-white"
                  : "bg-zinc-800 border-white/10 text-gray-300 hover:border-white/30"
              }`}
            >
              <SlidersHorizontal size={16} />
              <span className="hidden sm:inline">Filtros</span>
            </button>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-4 py-3 bg-zinc-800 border border-white/10 rounded-xl text-sm text-gray-300 hover:text-white transition-colors"
              >
                <X size={16} />
                <span className="hidden sm:inline">Limpiar</span>
              </button>
            )}
          </div>

          {/* Filters panel */}
          {filtersOpen && (
            <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 mb-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              <div>
                <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">Marca</label>
                <input
                  className={inputClass}
                  placeholder="Toyota..."
                  value={filters.brand ?? ""}
                  onChange={e => setFilters(f => ({ ...f, brand: e.target.value || undefined }))}
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">Condición</label>
                <select
                  className={inputClass}
                  value={filters.condition ?? ""}
                  onChange={e => setFilters(f => ({ ...f, condition: e.target.value || undefined }))}
                >
                  <option value="">Todos</option>
                  <option value="nuevo">Nuevo</option>
                  <option value="usado">Usado</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">Año desde</label>
                <input
                  className={inputClass}
                  type="number"
                  placeholder="2010"
                  min={1960}
                  max={currentYear}
                  value={filters.year_min ?? ""}
                  onChange={e => setFilters(f => ({ ...f, year_min: e.target.value ? parseInt(e.target.value) : undefined }))}
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">Año hasta</label>
                <input
                  className={inputClass}
                  type="number"
                  placeholder={String(currentYear)}
                  min={1960}
                  max={currentYear}
                  value={filters.year_max ?? ""}
                  onChange={e => setFilters(f => ({ ...f, year_max: e.target.value ? parseInt(e.target.value) : undefined }))}
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">Km máx.</label>
                <input
                  className={inputClass}
                  type="number"
                  placeholder="100000"
                  min={0}
                  value={filters.km_max ?? ""}
                  onChange={e => setFilters(f => ({ ...f, km_max: e.target.value ? parseInt(e.target.value) : undefined }))}
                />
              </div>
              <div>
                <label className="block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide">Precio máx.</label>
                <input
                  className={inputClass}
                  type="number"
                  placeholder="20000000"
                  min={0}
                  value={filters.price_max ?? ""}
                  onChange={e => setFilters(f => ({ ...f, price_max: e.target.value ? parseFloat(e.target.value) : undefined }))}
                />
              </div>
            </div>
          )}

          {/* Results */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden animate-pulse">
                  <div className="h-52 bg-zinc-800" />
                  <div className="p-5 space-y-3">
                    <div className="h-5 bg-zinc-800 rounded w-2/3" />
                    <div className="h-6 bg-zinc-800 rounded w-1/2" />
                    <div className="h-4 bg-zinc-800 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : vehicles.length === 0 ? (
            <div className="text-center py-24">
              <div className="text-6xl mb-4">🚗</div>
              <h3 className="text-white text-xl font-bold mb-2">No encontramos vehículos</h3>
              <p className="text-gray-400">Probá con otros filtros o revisá más tarde.</p>
              {hasFilters && (
                <button onClick={clearFilters} className="mt-6 text-red-500 hover:text-red-400 font-medium transition-colors">
                  Limpiar filtros
                </button>
              )}
            </div>
          ) : (
            <>
              <p className="text-gray-400 text-sm mb-4">{vehicles.length} vehículo{vehicles.length !== 1 ? "s" : ""} encontrado{vehicles.length !== 1 ? "s" : ""}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
