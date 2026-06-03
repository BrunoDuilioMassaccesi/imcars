import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import VehicleForm from "@/components/admin/VehicleForm";
import { ArrowLeft } from "lucide-react";

export default async function NuevoVehiculoPage() {
  const admin = await isAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-zinc-950">
      <header className="bg-zinc-900/80 backdrop-blur border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center gap-4">
          <Link href="/admin/dashboard" className="text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-white font-bold">Agregar vehículo</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <VehicleForm />
      </main>
    </div>
  );
}
