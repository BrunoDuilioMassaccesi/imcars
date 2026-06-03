export const dynamic = "force-dynamic";

import Link from "next/link";
import { ArrowRight, ShieldCheck, TrendingUp, Handshake, MapPin, ChevronDown, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import VehicleCard from "@/components/VehicleCard";
import { getSupabase } from "@/lib/supabase";
import { Vehicle } from "@/types";

async function getFeaturedVehicles(): Promise<Vehicle[]> {
  try {
    const { data, error } = await getSupabase()
      .from("vehicles")
      .select("*")
      .eq("status", "disponible")
      .order("created_at", { ascending: false })
      .limit(6);
    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}

const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL;
const tiktokUrl = process.env.NEXT_PUBLIC_TIKTOK_URL;

export default async function Home() {
  const featured = await getFeaturedVehicles();

  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-black" />
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(ellipse at 20% 50%, #dc2626 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, #f97316 0%, transparent 50%)",
            }}
          />
          <div className="absolute inset-0"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-2 text-red-400 text-sm font-medium mb-8 animate-fade-in-up">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              Concesionario Multimarca — Lomas de Zamora
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-8xl font-black leading-none tracking-tight mb-6 animate-fade-in-up animate-delay-100">
              Tu próximo auto<br />
              <span className="bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                te está esperando
              </span>
            </h1>

            <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up animate-delay-200">
              Encontrá el vehículo ideal entre nuestra selección de autos de todas las marcas. Compra, venta y consignaciones con la mejor atención.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animate-delay-300">
              <Link
                href="/catalogo"
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-red-500/30"
              >
                Ver catálogo completo
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/#contacto"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all backdrop-blur-sm"
              >
                Contactar ahora
              </Link>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
            <ChevronDown size={28} className="text-white" />
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">¿Qué hacemos?</p>
              <h2 className="text-4xl sm:text-5xl font-black text-white">Nuestros servicios</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <ShieldCheck size={32} className="text-red-500" />,
                  title: "Compra",
                  desc: "Adquirí el auto que siempre quisiste con financiación y las mejores condiciones del mercado.",
                },
                {
                  icon: <TrendingUp size={32} className="text-orange-500" />,
                  title: "Venta",
                  desc: "Vendé tu auto de forma rápida y segura. Tasamos tu vehículo al mejor precio del mercado.",
                },
                {
                  icon: <Handshake size={32} className="text-yellow-500" />,
                  title: "Consignaciones",
                  desc: "Dejanos tu auto en consignación y nos encargamos de todo. Sin complicaciones.",
                },
              ].map((s) => (
                <div
                  key={s.title}
                  className="bg-zinc-900/60 backdrop-blur border border-white/10 rounded-2xl p-8 hover:border-red-500/30 transition-all hover:bg-zinc-900/80 group"
                >
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    {s.icon}
                  </div>
                  <h3 className="text-white text-xl font-bold mb-3">{s.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AUTOS DESTACADOS */}
        {featured.length > 0 && (
          <section className="py-24 px-4 bg-zinc-900/30">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">Recién llegados</p>
                  <h2 className="text-4xl sm:text-5xl font-black text-white">Autos destacados</h2>
                </div>
                <Link
                  href="/catalogo"
                  className="hidden sm:inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm font-medium transition-colors"
                >
                  Ver todos <ArrowRight size={16} />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featured.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
              </div>

              <div className="text-center mt-10 sm:hidden">
                <Link href="/catalogo" className="inline-flex items-center gap-2 text-red-500 font-semibold">
                  Ver catálogo completo <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* NOSOTROS */}
        <section className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">Quiénes somos</p>
                <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
                  El concesionario que te da confianza
                </h2>
                <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                  En <span className="text-white font-semibold">IMCARS</span> somos un concesionario multimarca ubicado en Lomas de Zamora, Buenos Aires. Nos especializamos en brindar la mejor experiencia en compra, venta y consignación de vehículos.
                </p>
                <p className="text-gray-400 leading-relaxed mb-8">
                  Trabajamos con todas las marcas y modelos, ofreciendo vehículos en perfecto estado con toda la documentación al día.
                </p>
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
                >
                  Ver nuestros autos <ArrowRight size={18} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { num: "100%", label: "Multimarca" },
                  { num: "BA", label: "Lomas de Zamora" },
                  { num: "3", label: "Servicios" },
                  { num: "24/7", label: "WhatsApp" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-zinc-900 border border-white/10 rounded-2xl p-6 text-center">
                    <div className="text-3xl font-black text-red-500 mb-1">{stat.num}</div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* REDES SOCIALES */}
        {(instagramUrl || tiktokUrl) && (
          <section className="py-24 px-4 bg-zinc-900/20">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-14">
                <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-3">Comunidad</p>
                <h2 className="text-4xl sm:text-5xl font-black text-white">Seguinos en redes</h2>
                <p className="text-gray-400 mt-4 max-w-lg mx-auto">
                  Novedades, ingresos y el detrás de escena del concesionario.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-5 bg-zinc-900/60 backdrop-blur border border-white/10 rounded-2xl p-6 hover:border-pink-500/40 hover:bg-zinc-900/80 transition-all"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="white">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-bold text-lg">Instagram</p>
                      <p className="text-gray-400 text-sm mt-0.5 truncate">{instagramUrl.replace("https://www.instagram.com/", "@").replace("https://instagram.com/", "@")}</p>
                    </div>
                    <ExternalLink size={16} className="text-gray-600 group-hover:text-pink-400 transition-colors shrink-0" />
                  </a>
                )}

                {tiktokUrl && (
                  <a
                    href={tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-5 bg-zinc-900/60 backdrop-blur border border-white/10 rounded-2xl p-6 hover:border-white/30 hover:bg-zinc-900/80 transition-all"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-black border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="white">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/>
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-bold text-lg">TikTok</p>
                      <p className="text-gray-400 text-sm mt-0.5 truncate">{tiktokUrl.replace("https://www.tiktok.com/", "").replace("https://tiktok.com/", "")}</p>
                    </div>
                    <ExternalLink size={16} className="text-gray-600 group-hover:text-white transition-colors shrink-0" />
                  </a>
                )}
              </div>
            </div>
          </section>
        )}

        {/* CONTACTO */}
        <section id="contacto" className="py-24 px-4 bg-gradient-to-br from-red-950/30 via-zinc-900/50 to-zinc-950">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-red-500 text-sm font-semibold uppercase tracking-widest mb-4">Hablemos</p>
              <h2 className="text-4xl sm:text-5xl font-black text-white">
                ¿Listo para encontrar tu auto?
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              {/* Info + CTA */}
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <p className="text-gray-400 text-lg mb-6">
                  Estamos en <strong className="text-white">Lomas de Zamora, Buenos Aires</strong>. Contactanos y te asesoramos sin compromiso.
                </p>
                <a
                  href="https://maps.google.com/maps?q=Lomas+de+Zamora,+Buenos+Aires,+Argentina"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors group"
                >
                  <MapPin size={18} className="text-red-500 shrink-0" />
                  <span className="group-hover:underline">Lomas de Zamora, Buenos Aires, Argentina</span>
                </a>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WA_NUMBER ?? ""}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-lg hover:shadow-green-500/30"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Contactar por WhatsApp
                </a>
              </div>

              {/* Mapa */}
              <div className="rounded-2xl overflow-hidden border border-white/10 h-72 lg:h-80">
                <iframe
                  src="https://maps.google.com/maps?q=Lomas+de+Zamora,+Buenos+Aires,+Argentina&output=embed&z=14"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación IMCARS — Lomas de Zamora"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
