import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { brand, model, year, km, photos, price, whatsapp } = body;

  if (!brand?.trim() || !model?.trim() || !year || !km || !whatsapp?.trim()) {
    return NextResponse.json({ error: "Completá todos los campos obligatorios" }, { status: 400 });
  }

  const { data, error } = await getSupabase()
    .from("submissions")
    .insert([{ brand: brand.trim(), model: model.trim(), year, km, photos: photos ?? [], price: price ?? null, whatsapp: whatsapp.trim() }])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
