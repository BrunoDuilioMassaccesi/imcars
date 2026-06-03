import { NextRequest, NextResponse } from "next/server";

const BUCKET = "vehicle-photos";
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export async function POST(req: NextRequest) {
  let file: File | null = null;
  try {
    const formData = await req.formData();
    file = formData.get("file") as File | null;
  } catch {
    return NextResponse.json({ error: "Error al leer el archivo" }, { status: 400 });
  }

  if (!file) return NextResponse.json({ error: "No se recibió archivo" }, { status: 400 });
  if (!file.type.startsWith("image/")) return NextResponse.json({ error: "Solo imágenes" }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: "Máximo 5MB por imagen" }, { status: 400 });

  const ext = file.name.split(".").pop() ?? "jpg";
  const fileName = `submissions/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const buffer = await file.arrayBuffer();

  const uploadRes = await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/${fileName}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${SERVICE_KEY}`,
      "Content-Type": file.type,
      "x-upsert": "true",
    },
    body: buffer,
  });

  if (!uploadRes.ok) {
    const body = await uploadRes.text().catch(() => uploadRes.statusText);
    return NextResponse.json({ error: `Error al subir: ${body}` }, { status: 500 });
  }

  return NextResponse.json({ url: `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${fileName}` });
}
