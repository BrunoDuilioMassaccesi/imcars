import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const brand = searchParams.get("brand");
  const condition = searchParams.get("condition");
  const year_min = searchParams.get("year_min");
  const year_max = searchParams.get("year_max");
  const km_max = searchParams.get("km_max");
  const price_min = searchParams.get("price_min");
  const price_max = searchParams.get("price_max");
  const search = searchParams.get("search");
  const featured = searchParams.get("featured");
  const sort = searchParams.get("sort") ?? "newest";

  const db = getSupabase();
  let query = db.from("vehicles").select("*").eq("status", "disponible");

  switch (sort) {
    case "price_asc":
      query = query.order("price", { ascending: true });
      break;
    case "price_desc":
      query = query.order("price", { ascending: false });
      break;
    case "year_desc":
      query = query.order("year", { ascending: false });
      break;
    case "year_asc":
      query = query.order("year", { ascending: true });
      break;
    default:
      query = query.order("created_at", { ascending: false });
  }

  if (brand) query = query.ilike("brand", `%${brand}%`);
  if (condition) query = query.eq("condition", condition);
  if (year_min) query = query.gte("year", parseInt(year_min));
  if (year_max) query = query.lte("year", parseInt(year_max));
  if (km_max) query = query.lte("km", parseInt(km_max));
  if (price_min) query = query.gte("price", parseFloat(price_min));
  if (price_max) query = query.lte("price", parseFloat(price_max));
  if (search) {
    query = query.or(`brand.ilike.%${search}%,model.ilike.%${search}%`);
  }
  if (featured) query = query.limit(6);

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
