"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload, X, Loader2 } from "lucide-react";
import { Vehicle } from "@/types";

type FormData = Omit<Vehicle, "id" | "created_at">;

const empty: FormData = {
  brand: "",
  model: "",
  year: new Date().getFullYear(),
  km: 0,
  condition: "usado",
  price: null,
  currency: "ARS",
  color: "",
  transmission: null,
  fuel: null,
  engine: "",
  doors: null,
  description: "",
  technical_details: "",
  photos: [],
  status: "disponible",
  ml_url: null,
};

export default function VehicleForm({ vehicle }: { vehicle?: Vehicle }) {
  const router = useRouter();
  const [form, setForm] = useState<FormData>(vehicle ? { ...vehicle } : empty);
  const [uploading, setUploading] = useState(false);
  const [uploadingPreviews, setUploadingPreviews] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set(key: keyof FormData, value: unknown) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handlePhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    if (form.photos.length + files.length > 10) {
      setError("Máximo 10 fotos por vehículo");
      return;
    }

    const previews = files.map(f => URL.createObjectURL(f));
    setUploadingPreviews(previews);
    setUploading(true);
    setError("");

    const urls: string[] = [];
    for (const file of files) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        previews.forEach(p => URL.revokeObjectURL(p));
        setUploadingPreviews([]);
        setError(data.error);
        setUploading(false);
        return;
      }
      urls.push(data.url);
    }

    previews.forEach(p => URL.revokeObjectURL(p));
    setUploadingPreviews([]);
    set("photos", [...form.photos, ...urls]);
    setUploading(false);
  }

  function removePhoto(idx: number) {
    set("photos", form.photos.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const url = vehicle ? `/api/admin/vehicles/${vehicle.id}` : "/api/admin/vehicles";
    const method = vehicle ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (!res.ok) { setError(data.error); setSaving(false); return; }
    router.push("/admin/dashboard");
    router.refresh();
  }

  const inputClass = "w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors";
  const labelClass = "block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 text-sm">{error}</div>
      )}

      {/* Datos básicos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Marca *</label>
          <input className={inputClass} value={form.brand} onChange={e => set("brand", e.target.value)} required placeholder="Toyota" />
        </div>
        <div>
          <label className={labelClass}>Modelo *</label>
          <input className={inputClass} value={form.model} onChange={e => set("model", e.target.value)} required placeholder="Corolla" />
        </div>
        <div>
          <label className={labelClass}>Año *</label>
          <input className={inputClass} type="number" value={form.year} onChange={e => set("year", parseInt(e.target.value))} required min={1960} max={new Date().getFullYear() + 1} />
        </div>
        <div>
          <label className={labelClass}>Kilometraje *</label>
          <input className={inputClass} type="number" value={form.km} onChange={e => set("km", parseInt(e.target.value))} required min={0} placeholder="50000" />
        </div>
        <div>
          <label className={labelClass}>Condición *</label>
          <select className={inputClass} value={form.condition} onChange={e => set("condition", e.target.value)}>
            <option value="usado">Usado</option>
            <option value="nuevo">Nuevo</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Color</label>
          <input className={inputClass} value={form.color ?? ""} onChange={e => set("color", e.target.value)} placeholder="Blanco" />
        </div>
      </div>

      {/* Precio */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Precio</label>
          <input className={inputClass} type="number" value={form.price ?? ""} onChange={e => set("price", e.target.value ? parseFloat(e.target.value) : null)} min={0} placeholder="15000000" />
        </div>
        <div>
          <label className={labelClass}>Moneda</label>
          <select className={inputClass} value={form.currency} onChange={e => set("currency", e.target.value)}>
            <option value="ARS">ARS (Pesos)</option>
            <option value="USD">USD (Dólares)</option>
          </select>
        </div>
      </div>

      {/* Técnicos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Transmisión</label>
          <select className={inputClass} value={form.transmission ?? ""} onChange={e => set("transmission", e.target.value || null)}>
            <option value="">— Seleccionar —</option>
            <option value="manual">Manual</option>
            <option value="automatica">Automática</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Combustible</label>
          <select className={inputClass} value={form.fuel ?? ""} onChange={e => set("fuel", e.target.value || null)}>
            <option value="">— Seleccionar —</option>
            <option value="nafta">Nafta</option>
            <option value="diesel">Diesel</option>
            <option value="electrico">Eléctrico</option>
            <option value="hibrido">Híbrido</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Motor / Cilindrada</label>
          <input className={inputClass} value={form.engine ?? ""} onChange={e => set("engine", e.target.value)} placeholder="1.8 VVT-i" />
        </div>
        <div>
          <label className={labelClass}>Puertas</label>
          <input className={inputClass} type="number" value={form.doors ?? ""} onChange={e => set("doors", e.target.value ? parseInt(e.target.value) : null)} min={2} max={5} placeholder="4" />
        </div>
      </div>

      {/* Descripción */}
      <div>
        <label className={labelClass}>Descripción</label>
        <textarea className={`${inputClass} min-h-[100px] resize-y`} value={form.description ?? ""} onChange={e => set("description", e.target.value)} placeholder="Descripción general del vehículo..." />
      </div>
      <div>
        <label className={labelClass}>Detalles técnicos adicionales</label>
        <textarea className={`${inputClass} min-h-[80px] resize-y`} value={form.technical_details ?? ""} onChange={e => set("technical_details", e.target.value)} placeholder="ABS, airbags, techo solar..." />
      </div>

      {/* Mercado Libre */}
      <div>
        <label className={labelClass}>Link de Mercado Libre</label>
        <input
          className={inputClass}
          type="url"
          value={form.ml_url ?? ""}
          onChange={e => set("ml_url", e.target.value || null)}
          placeholder="https://www.mercadolibre.com.ar/..."
        />
        <p className="text-gray-600 text-xs mt-1.5">Opcional. Si lo completás, el cliente verá un botón para ir directo a la publicación.</p>
      </div>

      {/* Estado */}
      <div>
        <label className={labelClass}>Estado</label>
        <select className={inputClass} value={form.status} onChange={e => set("status", e.target.value)}>
          <option value="disponible">Disponible</option>
          <option value="reservado">Reservado</option>
          <option value="vendido">Vendido</option>
        </select>
      </div>

      {/* Fotos */}
      <div>
        <label className={labelClass}>Fotos ({form.photos.length}/10)</label>
        <label className="flex items-center justify-center gap-3 w-full border-2 border-dashed border-white/20 hover:border-red-500/50 rounded-xl py-8 cursor-pointer transition-colors">
          {uploading ? (
            <><Loader2 size={20} className="animate-spin text-red-500" /><span className="text-gray-400 text-sm">Subiendo...</span></>
          ) : (
            <><Upload size={20} className="text-gray-500" /><span className="text-gray-400 text-sm">Subir fotos (máx. 5MB c/u)</span></>
          )}
          <input type="file" accept="image/*" multiple className="hidden" onChange={handlePhotos} disabled={uploading || form.photos.length >= 10} />
        </label>

        {(form.photos.length > 0 || uploadingPreviews.length > 0) && (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-3">
            {form.photos.map((url, idx) => (
              <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden bg-zinc-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt="" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(idx)}
                  className="absolute top-1 right-1 w-6 h-6 bg-red-600 rounded-full items-center justify-center hidden group-hover:flex"
                >
                  <X size={12} className="text-white" />
                </button>
                {idx === 0 && (
                  <span className="absolute bottom-1 left-1 text-xs bg-black/70 text-white px-1.5 py-0.5 rounded">Principal</span>
                )}
              </div>
            ))}
            {uploadingPreviews.map((preview, idx) => (
              <div key={`pending-${idx}`} className="relative aspect-square rounded-lg overflow-hidden bg-zinc-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={preview} alt="" className="w-full h-full object-cover opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 size={20} className="animate-spin text-white" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl font-semibold transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={saving}
          className="flex-1 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
        >
          {saving && <Loader2 size={18} className="animate-spin" />}
          {vehicle ? "Guardar cambios" : "Publicar vehículo"}
        </button>
      </div>
    </form>
  );
}
