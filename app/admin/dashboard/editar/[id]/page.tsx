import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { isAdmin } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
import VehicleForm from "@/components/admin/VehicleForm";
import { Vehicle } from "@/types";
import { ArrowLeft } from "lucide-react";
import { toTitleCase } from "@/lib/format";

async function getVehicle(id: string): Promise<Vehicle | null> {
  const { data, error } = await getSupabase().from("vehicles").select("*").eq("id", id).single();
  if (error) return null;
  return data;
}

export default async function EditarVehiculoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const admin = await isAdmin();
  if (!admin) redirect("/admin/login");

  const { id } = await params;
  const vehicle = await getVehicle(id);
  if (!vehicle) notFound();

  return (
    <div className="min-h-screen bg-zinc-950">
      <header className="bg-zinc-900/80 backdrop-blur border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center gap-4">
          <Link href="/admin/dashboard" className="text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-white font-bold">Editar — {toTitleCase(vehicle.brand)} {toTitleCase(vehicle.model)}</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <VehicleForm vehicle={vehicle} />
      </main>
    </div>
  );
}
