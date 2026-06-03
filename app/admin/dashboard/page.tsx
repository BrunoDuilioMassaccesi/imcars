import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { isAdmin } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
import { Vehicle } from "@/types";
import AdminLogout from "./AdminLogout";
import DeleteButton from "./DeleteButton";
import { Plus, Edit2, Car, TrendingUp, Inbox } from "lucide-react";
import { toTitleCase } from "@/lib/format";

async function getPendingCount(): Promise<number> {
  const { count } = await getSupabase()
    .from("submissions")
    .select("*", { count: "exact", head: true })
    .eq("status", "para_revisar");
  return count ?? 0;
}

async function getVehicles(): Promise<Vehicle[]> {
  const { data, error } = await getSupabase()
    .from("vehicles")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data ?? [];
}

export default async function DashboardPage() {
  const admin = await isAdmin();
  if (!admin) redirect("/admin/login");

  const [vehicles, pendingCount] = await Promise.all([getVehicles(), getPendingCount()]);

  const stats = [
    { label: "Total",       value: vehicles.length,                                        color: "text-white",        border: "border-white/10",       bg: "" },
    { label: "Disponibles", value: vehicles.filter(v => v.status === "disponible").length, color: "text-green-400",    border: "border-green-500/20",   bg: "bg-green-500/5" },
    { label: "Reservados",  value: vehicles.filter(v => v.status === "reservado").length,  color: "text-orange-400",   border: "border-orange-500/20",  bg: "bg-orange-500/5" },
    { label: "Vendidos",    value: vehicles.filter(v => v.status === "vendido").length,     color: "text-red-400",      border: "border-red-500/20",     bg: "bg-red-500/5" },
  ];

  const statusColor: Record<string, string> = {
    disponible: "bg-green-500/20 text-green-400 border-green-500/30",
    reservado: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    vendido: "bg-red-500/20 text-red-400 border-red-500/30",
  };

  return (
    <div className="min-h-screen bg-zinc-950">
      {/* Top bar */}
      <header className="bg-zinc-900/80 backdrop-blur border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 via-orange-400 to-yellow-400 p-0.5">
              <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center">
                <span className="text-xs font-black text-red-500">IM</span>
              </div>
            </div>
            <span className="text-white font-black tracking-wider">
              IM<span className="text-red-500">CARS</span>
              <span className="text-gray-400 font-normal text-sm ml-2">Admin</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="text-gray-400 hover:text-white text-sm transition-colors">Ver web</Link>
            <AdminLogout />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className={`rounded-2xl border ${s.border} ${s.bg} px-5 py-4`}>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-widest mb-1">{s.label}</p>
              <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-white">Vehículos</h1>
            <p className="text-gray-400 text-sm mt-1">{vehicles.length} vehículo{vehicles.length !== 1 ? "s" : ""} en total</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/dashboard/ingresos"
              className="relative inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-white px-4 py-2.5 rounded-xl font-semibold transition-colors text-sm"
            >
              <Inbox size={16} />
              Ingresos
              {pendingCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {pendingCount}
                </span>
              )}
            </Link>
            <Link
              href="/admin/dashboard/nuevo"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-colors"
            >
              <Plus size={18} />
              Agregar vehículo
            </Link>
          </div>
        </div>

        {vehicles.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-white/10 rounded-2xl">
            <Car size={48} className="text-zinc-700 mx-auto mb-4" />
            <h3 className="text-white text-xl font-bold mb-2">No hay vehículos aún</h3>
            <p className="text-gray-400 mb-6">Empezá cargando el primer auto al catálogo.</p>
            <Link
              href="/admin/dashboard/nuevo"
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              <Plus size={18} />
              Agregar primer vehículo
            </Link>
          </div>
        ) : (
          <div className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400 text-xs uppercase tracking-wide">
                    <th className="text-left px-4 py-3 font-medium">Vehículo</th>
                    <th className="text-left px-4 py-3 font-medium hidden sm:table-cell">Año / Km</th>
                    <th className="text-left px-4 py-3 font-medium hidden md:table-cell">Precio</th>
                    <th className="text-left px-4 py-3 font-medium">Estado</th>
                    <th className="text-right px-4 py-3 font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {vehicles.map((v) => (
                    <tr key={v.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-9 rounded-lg overflow-hidden bg-zinc-800 shrink-0">
                            {v.photos?.[0] ? (
                              <Image src={v.photos[0]} alt="" width={48} height={36} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                <Car size={16} />
                              </div>
                            )}
                          </div>
                          <span className="text-white font-medium">{toTitleCase(v.brand)} {toTitleCase(v.model)}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-400 hidden sm:table-cell">
                        {v.year} · {v.km.toLocaleString("es-AR")} km
                      </td>
                      <td className="px-4 py-3 text-white font-medium hidden md:table-cell">
                        {v.price
                          ? `${v.currency === "USD" ? "USD" : "$"} ${v.price.toLocaleString("es-AR")}`
                          : <span className="text-gray-500">Sin precio</span>
                        }
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${statusColor[v.status] ?? ""}`}>
                          {v.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/dashboard/editar/${v.id}`}
                            className="w-8 h-8 bg-zinc-800 hover:bg-zinc-700 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                          >
                            <Edit2 size={14} />
                          </Link>
                          <DeleteButton id={v.id} name={`${toTitleCase(v.brand)} ${toTitleCase(v.model)}`} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
