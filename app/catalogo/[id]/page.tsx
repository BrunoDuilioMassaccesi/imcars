export const dynamic = "force-dynamic";

import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Gauge, Fuel, Settings2, Palette, DoorOpen, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { getSupabase } from "@/lib/supabase";
import { Vehicle } from "@/types";
import GalleryClient from "./GalleryClient";
import ShareButton from "./ShareButton";
import VehicleCard from "@/components/VehicleCard";
import { toTitleCase } from "@/lib/format";

async function getVehicle(id: string): Promise<Vehicle | null> {
  try {
    const { data, error } = await getSupabase()
      .from("vehicles")
      .select("*")
      .eq("id", id)
      .single();
    if (error) return null;
    return data;
  } catch {
    return null;
  }
}

async function getSimilarVehicles(currentId: string, condition: string): Promise<Vehicle[]> {
  try {
    const { data } = await getSupabase()
      .from("vehicles")
      .select("*")
      .eq("status", "disponible")
      .eq("condition", condition)
      .neq("id", currentId)
      .limit(3);
    if ((data?.length ?? 0) >= 2) return data!;
    const { data: fallback } = await getSupabase()
      .from("vehicles")
      .select("*")
      .eq("status", "disponible")
      .neq("id", currentId)
      .order("created_at", { ascending: false })
      .limit(3);
    return fallback ?? [];
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const vehicle = await getVehicle(id);
  if (!vehicle) return { title: "Vehículo no encontrado — IMCARS" };

  const price = vehicle.price
    ? `${vehicle.currency === "USD" ? "USD" : "$"} ${vehicle.price.toLocaleString("es-AR")}`
    : "Consultar precio";

  const desc = `${vehicle.brand} ${vehicle.model} ${vehicle.year} — ${vehicle.km.toLocaleString("es-AR")} km · ${price}. Concesionario IMCARS, Lomas de Zamora.`;

  return {
    title: `${vehicle.brand} ${vehicle.model} ${vehicle.year} — IMCARS`,
    description: desc,
    openGraph: {
      title: `${vehicle.brand} ${vehicle.model} ${vehicle.year}`,
      description: desc,
      images: vehicle.photos[0]
        ? [{ url: vehicle.photos[0], alt: `${vehicle.brand} ${vehicle.model}` }]
        : [],
    },
  };
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = await getVehicle(id);
  if (!vehicle) notFound();

  const similar = await getSimilarVehicles(id, vehicle.condition);

  const brand = toTitleCase(vehicle.brand);
  const model = toTitleCase(vehicle.model);
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER ?? "";
  const waMessage = `Hola! Me interesa el ${brand} ${model} ${vehicle.year} que vi en la web de IMCARS.`;
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

  const price = vehicle.price
    ? `${vehicle.currency === "USD" ? "USD" : "$"} ${vehicle.price.toLocaleString("es-AR")}`
    : "Consultar precio";

  const specs = [
    { icon: <Calendar size={18} />, label: "Año", value: String(vehicle.year) },
    { icon: <Gauge size={18} />, label: "Kilometraje", value: `${vehicle.km.toLocaleString("es-AR")} km` },
    vehicle.fuel && { icon: <Fuel size={18} />, label: "Combustible", value: vehicle.fuel.charAt(0).toUpperCase() + vehicle.fuel.slice(1) },
    vehicle.transmission && { icon: <Settings2 size={18} />, label: "Transmisión", value: vehicle.transmission.charAt(0).toUpperCase() + vehicle.transmission.slice(1) },
    vehicle.color && { icon: <Palette size={18} />, label: "Color", value: vehicle.color },
    vehicle.doors && { icon: <DoorOpen size={18} />, label: "Puertas", value: String(vehicle.doors) },
    vehicle.engine && { icon: <Info size={18} />, label: "Motor", value: vehicle.engine },
  ].filter(Boolean) as { icon: React.ReactNode; label: string; value: string }[];

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <Link href="/catalogo" className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm font-medium transition-colors mb-8">
            <ArrowLeft size={16} />
            Volver al catálogo
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Gallery */}
            <GalleryClient photos={vehicle.photos} title={`${brand} ${model}`} />

            {/* Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                  vehicle.condition === "nuevo"
                    ? "bg-green-500/20 text-green-400 border border-green-500/30"
                    : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                }`}>
                  {vehicle.condition === "nuevo" ? "Nuevo" : "Usado"}
                </span>
                {vehicle.status !== "disponible" && (
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 uppercase">
                    {vehicle.status}
                  </span>
                )}
              </div>

              <h1 className="text-4xl font-black text-white mb-2">{brand} {model}</h1>
              <p className="text-red-500 text-3xl font-black mb-8">{price}</p>

              {/* Specs grid */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {specs.map((s) => (
                  <div key={s.label} className="bg-zinc-900 border border-white/10 rounded-xl p-3 flex items-center gap-3">
                    <span className="text-gray-500 shrink-0">{s.icon}</span>
                    <div>
                      <div className="text-gray-500 text-xs">{s.label}</div>
                      <div className="text-white text-sm font-medium">{s.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              {vehicle.description && (
                <div className="mb-6">
                  <h3 className="text-white font-bold mb-2">Descripción</h3>
                  <p className="text-gray-400 leading-relaxed">{vehicle.description}</p>
                </div>
              )}

              {vehicle.technical_details && (
                <div className="mb-8">
                  <h3 className="text-white font-bold mb-2">Detalles técnicos</h3>
                  <p className="text-gray-400 leading-relaxed">{vehicle.technical_details}</p>
                </div>
              )}

              <div className="flex flex-col gap-3">
                {vehicle.ml_url && (
                  <a
                    href={vehicle.ml_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-3 bg-[#FFE600] hover:bg-yellow-300 text-zinc-900 py-4 rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-yellow-500/20"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                    Ver publicación en Mercado Libre
                  </a>
                )}
                {waNumber && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-bold text-lg transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-green-500/20"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    Consultar por este auto
                  </a>
                )}
                <ShareButton vehicleTitle={`${brand} ${model} ${vehicle.year}`} />
              </div>
            </div>
          </div>
        </div>

        {similar.length > 0 && (
          <div className="border-t border-white/10 mt-8 py-14 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-2">Seguí explorando</p>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">Otros vehículos disponibles</h2>
                </div>
                <Link href="/catalogo" className="hidden sm:inline-flex items-center gap-1.5 text-gray-400 hover:text-white text-sm font-medium transition-colors">
                  Ver todos <ArrowLeft size={14} className="rotate-180" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {similar.map(v => <VehicleCard key={v.id} vehicle={v} />)}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
      <WhatsAppButton message={waMessage} />
    </>
  );
}
