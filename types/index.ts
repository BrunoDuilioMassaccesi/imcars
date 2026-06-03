export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  year: number;
  km: number;
  condition: "nuevo" | "usado";
  price: number | null;
  currency: "ARS" | "USD";
  color: string | null;
  transmission: "manual" | "automatica" | null;
  fuel: "nafta" | "diesel" | "electrico" | "hibrido" | null;
  engine: string | null;
  doors: number | null;
  description: string | null;
  technical_details: string | null;
  photos: string[];
  status: "disponible" | "reservado" | "vendido";
  ml_url: string | null;
  created_at: string;
}

export interface Submission {
  id: string;
  brand: string;
  model: string;
  year: number;
  km: number;
  photos: string[];
  price: number | null;
  whatsapp: string;
  status: "para_revisar" | "visto";
  created_at: string;
}

export interface VehicleFilters {
  brand?: string;
  year_min?: number;
  year_max?: number;
  km_max?: number;
  condition?: string;
  price_min?: number;
  price_max?: number;
  search?: string;
}
