"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCheck, RotateCcw, ChevronDown, ChevronUp, Inbox, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Submission } from "@/types";
import { toTitleCase } from "@/lib/format";

function cleanPhone(phone: string) {
  return phone.replace(/\D/g, "");
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const m = Math.floor(diff / 60000);
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (d > 0) return `hace ${d}d`;
  if (h > 0) return `hace ${h}h`;
  if (m > 0) return `hace ${m}m`;
  return "ahora";
}

function SubmissionCard({
  sub,
  onStatusChange,
  dimmed = false,
}: {
  sub: Submission;
  onStatusChange: (id: string, status: "para_revisar" | "visto") => void;
  dimmed?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const brand = toTitleCase(sub.brand);
  const model = toTitleCase(sub.model);
  const waNumber = cleanPhone(sub.whatsapp);
  const waMsg = encodeURIComponent(`Hola! Te contactamos desde IMCARS por tu publicacion del ${brand} ${model} ${sub.year}.`);

  async function toggleStatus() {
    setLoading(true);
    const next = sub.status === "para_revisar" ? "visto" : "para_revisar";
    const res = await fetch(`/api/admin/submissions/${sub.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) onStatusChange(sub.id, next);
    setLoading(false);
  }

  return (
    <div className={`bg-zinc-900 border rounded-2xl overflow-hidden transition-all ${dimmed ? "border-white/5 opacity-60" : "border-white/10"}`}>
      {/* Main info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            {sub.photos[0] ? (
              <button onClick={() => setLightbox(0)} className="w-16 h-12 rounded-xl overflow-hidden bg-zinc-800 shrink-0 cursor-zoom-in">
                <Image src={sub.photos[0]} alt="" width={64} height={48} className="w-full h-full object-cover" />
              </button>
            ) : (
              <div className="w-16 h-12 rounded-xl bg-zinc-800 shrink-0 flex items-center justify-center text-zinc-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/><rect width="13" height="9" x="9" y="11" rx="1"/><circle cx="11.5" cy="20.5" r=".5"/><circle cx="19.5" cy="20.5" r=".5"/>
                </svg>
              </div>
            )}
            <div>
              <p className="text-white font-bold text-base leading-tight">{brand} {model}</p>
              <p className="text-gray-400 text-sm mt-0.5">
                {sub.year} · {sub.km.toLocaleString("es-AR")} km
                {sub.price && <> · <span className="text-white font-medium">${sub.price.toLocaleString("es-AR")}</span></>}
              </p>
            </div>
          </div>
          <span className="text-gray-600 text-xs shrink-0">{timeAgo(sub.created_at)}</span>
        </div>

        {/* Extra photos */}
        {sub.photos.length > 1 && (
          <div className="flex gap-2 mb-4 flex-wrap">
            {sub.photos.slice(1, 6).map((url, i) => (
              <button key={i} onClick={() => setLightbox(i + 1)} className="w-14 h-10 rounded-lg overflow-hidden bg-zinc-800 shrink-0 cursor-zoom-in">
                <Image src={url} alt="" width={56} height={40} className="w-full h-full object-cover" />
              </button>
            ))}
            {sub.photos.length > 6 && (
              <button onClick={() => setLightbox(6)} className="w-14 h-10 rounded-lg bg-zinc-800 shrink-0 flex items-center justify-center text-gray-400 hover:text-white text-xs font-medium transition-colors cursor-zoom-in">
                +{sub.photos.length - 6}
              </button>
            )}
          </div>
        )}

        {/* WA + actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-gray-500 text-xs uppercase tracking-wide mb-0.5">WhatsApp</p>
            <p className="text-white text-sm font-mono">{sub.whatsapp}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <a
              href={`https://wa.me/${waNumber}?text=${waMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              Contactar
            </a>
            <button
              onClick={toggleStatus}
              disabled={loading}
              className={`flex items-center gap-2 text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors border ${
                sub.status === "para_revisar"
                  ? "border-white/10 text-gray-400 hover:border-white/20 hover:text-white"
                  : "border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500/20"
              }`}
            >
              {sub.status === "para_revisar" ? (
                <><CheckCheck size={13} /> Marcar como visto</>
              ) : (
                <><RotateCcw size={13} /> Mover a revisar</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && sub.photos[lightbox] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          {/* Close */}
          <button className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors" onClick={() => setLightbox(null)}>
            <X size={20} />
          </button>

          {/* Prev */}
          {lightbox > 0 && (
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              onClick={e => { e.stopPropagation(); setLightbox(lightbox - 1); }}
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {/* Image */}
          <div className="relative max-w-4xl max-h-[80vh] w-full h-full" onClick={e => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sub.photos[lightbox]}
              alt=""
              className="w-full h-full object-contain"
            />
          </div>

          {/* Next */}
          {lightbox < sub.photos.length - 1 && (
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
              onClick={e => { e.stopPropagation(); setLightbox(lightbox + 1); }}
            >
              <ChevronRight size={20} />
            </button>
          )}

          {/* Counter */}
          {sub.photos.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1.5 rounded-full">
              {lightbox + 1} / {sub.photos.length}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function IngresosPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [showVisto, setShowVisto] = useState(false);

  useEffect(() => {
    fetch("/api/admin/submissions")
      .then(r => r.json())
      .then(d => { setSubmissions(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  function handleStatusChange(id: string, status: "para_revisar" | "visto") {
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  }

  const pendientes = submissions.filter(s => s.status === "para_revisar");
  const vistos = submissions.filter(s => s.status === "visto");

  return (
    <div className="min-h-screen bg-zinc-950">
      <header className="bg-zinc-900/80 backdrop-blur border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center gap-4">
          <Link href="/admin/dashboard" className="text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-white font-bold flex-1">Ingresos</h1>
          {pendientes.length > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              {pendientes.length} para revisar
            </span>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          </div>
        ) : submissions.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-white/10 rounded-2xl">
            <Inbox size={48} className="text-zinc-700 mx-auto mb-4" />
            <h3 className="text-white text-xl font-bold mb-2">Sin consultas aún</h3>
            <p className="text-gray-500 text-sm">Cuando alguien complete el formulario de "Vendé tu auto", aparece acá.</p>
          </div>
        ) : (
          <>
            {/* Pendientes */}
            {pendientes.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl mb-8">
                <CheckCheck size={32} className="text-green-500 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">Todas las consultas están revisadas.</p>
              </div>
            ) : (
              <div className="space-y-4 mb-8">
                {pendientes.map(s => (
                  <SubmissionCard key={s.id} sub={s} onStatusChange={handleStatusChange} />
                ))}
              </div>
            )}

            {/* Vistos (colapsados) */}
            {vistos.length > 0 && (
              <div>
                <button
                  onClick={() => setShowVisto(v => !v)}
                  className="w-full flex items-center justify-between px-4 py-3 bg-zinc-900/60 border border-white/5 rounded-xl text-gray-500 hover:text-gray-400 transition-colors text-sm mb-3"
                >
                  <span>{vistos.length} consulta{vistos.length !== 1 ? "s" : ""} vista{vistos.length !== 1 ? "s" : ""}</span>
                  {showVisto ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                {showVisto && (
                  <div className="space-y-4">
                    {vistos.map(s => (
                      <SubmissionCard key={s.id} sub={s} onStatusChange={handleStatusChange} dimmed />
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
