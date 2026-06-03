"use client";

import { useState } from "react";
import { Upload, X, Loader2, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const currentYear = new Date().getFullYear();

const inputClass = "w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors";
const labelClass = "block text-gray-400 text-xs font-medium mb-1.5 uppercase tracking-wide";

export default function VenderPage() {
  const [form, setForm] = useState({
    brand: "", model: "", year: currentYear, km: "", price: "", whatsapp: "",
  });
  const [photos, setPhotos] = useState<string[]>([]);
  const [uploadingPreviews, setUploadingPreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  function set(key: string, value: string | number) {
    setForm(prev => ({ ...prev, [key]: value }));
  }

  async function handlePhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    if (photos.length + files.length > 10) { setError("Máximo 10 fotos"); return; }
    const previews = files.map(f => URL.createObjectURL(f));
    setUploadingPreviews(previews);
    setUploading(true);
    setError("");
    const urls: string[] = [];
    for (const file of files) {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/submissions/upload", { method: "POST", body: fd });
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
    setPhotos(prev => [...prev, ...urls]);
    setUploading(false);
  }

  function removePhoto(idx: number) {
    setPhotos(prev => prev.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const res = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        brand: form.brand,
        model: form.model,
        year: parseInt(String(form.year)),
        km: parseInt(String(form.km)) || 0,
        price: form.price ? parseFloat(form.price) : null,
        whatsapp: form.whatsapp,
        photos,
      }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error); setSaving(false); return; }
    setSuccess(true);
    setSaving(false);
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen">
        {/* Header */}
        <div className="bg-zinc-900/50 border-b border-white/10 py-10 px-4">
          <div className="max-w-2xl mx-auto">
            <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-2">Consignaciones</p>
            <h1 className="text-4xl sm:text-5xl font-black text-white">Vendé tu auto</h1>
            <p className="text-gray-400 mt-3 text-lg">Completá el formulario y te contactamos para hacer la tasación.</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 py-10">
          {success ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} className="text-green-400" />
              </div>
              <h2 className="text-3xl font-black text-white mb-3">¡Consulta enviada!</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-sm mx-auto leading-relaxed">
                Recibimos los datos de tu auto. Te vamos a contactar pronto al WhatsApp que dejaste.
              </p>
              <button
                onClick={() => { setSuccess(false); setForm({ brand: "", model: "", year: currentYear, km: "", price: "", whatsapp: "" }); setPhotos([]); }}
                className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 border border-white/10 text-white px-6 py-3 rounded-full font-semibold transition-colors text-sm"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 text-sm">{error}</div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Marca *</label>
                  <input className={inputClass} value={form.brand} onChange={e => set("brand", e.target.value)} required placeholder="Toyota" autoCapitalize="words" />
                </div>
                <div>
                  <label className={labelClass}>Modelo *</label>
                  <input className={inputClass} value={form.model} onChange={e => set("model", e.target.value)} required placeholder="Corolla" autoCapitalize="words" />
                </div>
                <div>
                  <label className={labelClass}>Año *</label>
                  <input className={inputClass} type="number" value={form.year} onChange={e => set("year", e.target.value)} required min={1960} max={currentYear + 1} />
                </div>
                <div>
                  <label className={labelClass}>Kilometraje *</label>
                  <input className={inputClass} type="number" value={form.km} onChange={e => set("km", e.target.value)} required min={0} placeholder="87000" />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Precio ideal <span className="normal-case text-gray-600">(opcional)</span></label>
                  <input className={inputClass} type="number" value={form.price} onChange={e => set("price", e.target.value)} min={0} placeholder="5000000" />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>Tu número de WhatsApp *</label>
                  <input className={inputClass} type="tel" value={form.whatsapp} onChange={e => set("whatsapp", e.target.value)} required placeholder="11 2345-6789" />
                  <p className="text-gray-600 text-xs mt-1.5">Te vamos a escribir a este número.</p>
                </div>
              </div>

              {/* Fotos */}
              <div>
                <label className={labelClass}>Fotos del auto <span className="normal-case text-gray-600">(opcional, máx. 10)</span></label>
                <label className={`flex items-center justify-center gap-3 w-full border-2 border-dashed rounded-xl py-7 cursor-pointer transition-colors ${uploading ? "border-white/10" : "border-white/15 hover:border-red-500/40"}`}>
                  {uploading ? (
                    <><Loader2 size={20} className="animate-spin text-red-500" /><span className="text-gray-400 text-sm">Subiendo...</span></>
                  ) : (
                    <><Upload size={20} className="text-gray-500" /><span className="text-gray-400 text-sm">Subir fotos (máx. 5MB c/u)</span></>
                  )}
                  <input type="file" accept="image/*" multiple className="hidden" onChange={handlePhotos} disabled={uploading || photos.length >= 10} />
                </label>

                {(photos.length > 0 || uploadingPreviews.length > 0) && (
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 mt-3">
                    {photos.map((url, idx) => (
                      <div key={idx} className="relative group aspect-square rounded-lg overflow-hidden bg-zinc-800">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={url} alt="" className="w-full h-full object-cover" />
                        <button type="button" onClick={() => removePhoto(idx)}
                          className="absolute top-1 right-1 w-6 h-6 bg-red-600 rounded-full items-center justify-center hidden group-hover:flex">
                          <X size={11} className="text-white" />
                        </button>
                        {idx === 0 && <span className="absolute bottom-1 left-1 text-xs bg-black/70 text-white px-1.5 py-0.5 rounded">Principal</span>}
                      </div>
                    ))}
                    {uploadingPreviews.map((preview, idx) => (
                      <div key={`p-${idx}`} className="relative aspect-square rounded-lg overflow-hidden bg-zinc-800">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={preview} alt="" className="w-full h-full object-cover opacity-40" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Loader2 size={18} className="animate-spin text-white" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={saving || uploading}
                className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white py-4 rounded-2xl font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                {saving && <Loader2 size={20} className="animate-spin" />}
                {saving ? "Enviando..." : "Enviar consulta"}
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
