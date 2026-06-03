"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { Gauge, Calendar, Fuel, Tag, ShoppingCart } from "lucide-react";
import { Vehicle } from "@/types";
import { toTitleCase } from "@/lib/format";

export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const router = useRouter();
  const photo = vehicle.photos?.[0];
  const brand = toTitleCase(vehicle.brand);
  const model = toTitleCase(vehicle.model);
  const price = vehicle.price
    ? `${vehicle.currency === "USD" ? "USD" : "$"} ${vehicle.price.toLocaleString("es-AR")}`
    : "Consultar precio";

  return (
    <div
      className="group block cursor-pointer"
      onClick={() => router.push(`/catalogo/${vehicle.id}`)}
    >
      <div className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden hover:border-red-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10 hover:-translate-y-1">
        <div className="relative h-52 bg-zinc-800 overflow-hidden">
          {photo ? (
            <Image
              src={photo}
              alt={`${brand} ${model}`}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-600">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
                <rect width="13" height="9" x="9" y="11" rx="1" />
                <circle cx="11.5" cy="20.5" r=".5" />
                <circle cx="19.5" cy="20.5" r=".5" />
              </svg>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
              vehicle.condition === "nuevo"
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
            }`}>
              {vehicle.condition === "nuevo" ? "Nuevo" : "Usado"}
            </span>
          </div>
          {vehicle.status !== "disponible" && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-bold text-lg uppercase tracking-widest">
                {vehicle.status}
              </span>
            </div>
          )}
        </div>

        <div className="p-5">
          <h3 className="text-white font-bold text-lg leading-tight mb-1">
            {brand} {model}
          </h3>
          <p className="text-red-500 font-bold text-xl mb-4">{price}</p>

          <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
            <div className="flex items-center gap-1.5">
              <Calendar size={13} className="text-gray-500" />
              <span>{vehicle.year}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Gauge size={13} className="text-gray-500" />
              <span>{vehicle.km.toLocaleString("es-AR")} km</span>
            </div>
            {vehicle.fuel && (
              <div className="flex items-center gap-1.5">
                <Fuel size={13} className="text-gray-500" />
                <span className="capitalize">{vehicle.fuel}</span>
              </div>
            )}
            {vehicle.transmission && (
              <div className="flex items-center gap-1.5">
                <Tag size={13} className="text-gray-500" />
                <span className="capitalize">{vehicle.transmission}</span>
              </div>
            )}
          </div>

          {vehicle.ml_url && (
            <div className="mt-3 pt-3 border-t border-white/5">
              <a
                href={vehicle.ml_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border border-yellow-400/40 text-yellow-400 hover:border-yellow-400/80 hover:text-yellow-300 transition-colors"
              >
                <ShoppingCart size={11} />
                Ver en Mercado Libre
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
