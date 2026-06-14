export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8010/api";

export type Category = {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
};

export type Template = {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  description?: string | null;
  features?: string[] | null;
  styles?: string[] | null;
  price: number;
  discount_price?: number | null;
  preview_image?: string | null;
  demo_url?: string | null;
  is_popular: boolean;
  category?: Category;
};

export type Music = {
  id: number;
  title: string;
  artist?: string | null;
  file_path: string;
  duration_seconds?: number | null;
};

export type Order = {
  id: number;
  order_code: string;
  customer_name: string;
  customer_phone: string;
  event_name: string;
  primary_names: string;
  status: string;
  total_price: number;
  payment?: {
    id: number;
    status: string;
    proof_path?: string | null;
  } | null;
  invitation?: {
    slug: string;
    is_published: boolean;
  } | null;
};

export type Invitation = {
  id: number;
  slug: string;
  title: string;
  content?: Record<string, unknown> | null;
  order: Order & {
    event_date: string;
    event_time?: string | null;
    venue_name?: string | null;
    venue_address?: string | null;
    google_maps_url?: string | null;
    opening_text?: string | null;
    closing_text?: string | null;
    template?: Template;
    music?: Music | null;
    photos?: { id: number; file_path: string; caption?: string | null }[];
  };
  guest_books?: { id: number; guest_name: string; message: string }[];
  digital_gifts?: { id: number; bank_name: string; account_number: string; account_holder: string }[];
};

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function statusLabel(status: string): string {
  const labels: Record<string, string> = {
    waiting_payment: "Menunggu pembayaran",
    processing: "Diproses",
    completed: "Selesai",
    revision: "Revisi",
    cancelled: "Dibatalkan",
  };

  return labels[status] ?? status;
}
