"use client";

import { FormEvent, Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { API_URL, formatRupiah, Music, Template } from "@/lib/api";

type OrderResponse = {
  data: {
    order_code: string;
    total_price: number;
    status: string;
  };
  whatsapp_redirect: string;
};

const fieldClass =
  "h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none transition focus:border-[#9b7b36] focus:ring-2 focus:ring-[#d6b56d]/25";
const textAreaClass =
  "min-h-24 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-[#9b7b36] focus:ring-2 focus:ring-[#d6b56d]/25";

export default function OrderPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl px-4 py-10 text-sm text-stone-600">Memuat form...</div>}>
      <OrderContent />
    </Suspense>
  );
}

function OrderContent() {
  const searchParams = useSearchParams();
  const selectedTemplateId = searchParams.get("template") ?? "";
  const [templates, setTemplates] = useState<Template[]>([]);
  const [musics, setMusics] = useState<Music[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OrderResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch(`${API_URL}/templates?per_page=100`).then((response) => response.json()),
      fetch(`${API_URL}/musics`).then((response) => response.json()),
    ]).then(([templateData, musicData]) => {
      setTemplates(templateData.data ?? []);
      setMusics(musicData ?? []);
    });
  }, []);

  const selectedTemplate = useMemo(
    () => templates.find((template) => String(template.id) === selectedTemplateId),
    [selectedTemplateId, templates],
  );

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    const form = new FormData(event.currentTarget);
    const customMusic = form.get("custom_music");

    if (customMusic instanceof File && customMusic.size === 0) {
      form.delete("custom_music");
    }

    for (const [key, value] of Array.from(form.entries())) {
      if (typeof value === "string" && value.trim() === "") {
        form.delete(key);
      }
    }

    try {
      const response = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: form,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message ?? "Order gagal dibuat.");
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order gagal dibuat.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">Pemesanan</p>
        <h1 className="mt-3 text-4xl font-semibold text-stone-950">Form Pemesanan Undangan</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">
          Isi data acara dengan lengkap. Foto utama, galeri, dan musik MP3 manual bisa langsung diupload.
        </p>
      </div>

      <form onSubmit={submitOrder} className="grid gap-6 rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
        <section className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Template
            <select name="template_id" defaultValue={selectedTemplateId} required className={fieldClass}>
              <option value="">Pilih template</option>
              {templates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name} - {formatRupiah(template.discount_price ?? template.price)}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Musik bawaan
            <select name="music_id" className={fieldClass}>
              <option value="">Tanpa musik / upload nanti</option>
              {musics.map((music) => (
                <option key={music.id} value={music.id}>
                  {music.title}
                </option>
              ))}
            </select>
          </label>
        </section>

        <section className="rounded-lg border border-dashed border-[#d6b56d] bg-[#fffdf7] p-4">
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Upload musik sendiri
            <input
              name="custom_music"
              type="file"
              accept="audio/mpeg,.mp3"
              className="block w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-[#151515] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
            />
          </label>
          <p className="mt-2 text-xs leading-5 text-stone-600">
            Format hanya MP3, maksimal 10MB. Jika musik manual diupload, sistem akan memakai file ini
            dan mengabaikan pilihan musik bawaan.
          </p>
        </section>

        {selectedTemplate ? (
          <div className="rounded-md bg-[#fbfaf6] p-4 text-sm text-stone-700">
            Template dipilih: <span className="font-semibold text-stone-950">{selectedTemplate.name}</span>
          </div>
        ) : null}

        <section className="grid gap-4 rounded-lg border border-stone-200 bg-[#fbfaf6] p-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Foto utama
            <input
              name="main_photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="block w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-[#151515] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
            />
            <span className="text-xs font-normal text-stone-500">JPG, PNG, WEBP maksimal 4MB.</span>
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Galeri foto
            <input
              name="gallery_photos[]"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="block w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-[#151515] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
            />
            <span className="text-xs font-normal text-stone-500">Bisa pilih beberapa foto sekaligus.</span>
          </label>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Nama pemesan
            <input name="customer_name" required className={fieldClass} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Nomor WhatsApp
            <input name="customer_phone" required className={fieldClass} placeholder="62812..." />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Email
            <input name="customer_email" type="email" className={fieldClass} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Jenis acara
            <input name="event_type" required className={fieldClass} placeholder="pernikahan, wisuda, ulang tahun" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Nama acara
            <input name="event_name" required className={fieldClass} placeholder="Pernikahan Andi & Sinta" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Nama utama
            <input name="primary_names" required className={fieldClass} placeholder="Andi & Sinta" />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Tanggal acara
            <input name="event_date" type="date" required className={fieldClass} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Jam acara
            <input name="event_time" type="time" className={fieldClass} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Nama lokasi
            <input name="venue_name" className={fieldClass} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Slug undangan
            <input name="desired_slug" className={fieldClass} placeholder="andi-sinta" />
          </label>
        </section>

        <label className="grid gap-2 text-sm font-medium text-stone-800">
          Alamat lengkap
          <textarea name="venue_address" className={textAreaClass} />
        </label>
        <label className="grid gap-2 text-sm font-medium text-stone-800">
          Link Google Maps
          <input name="google_maps_url" type="url" className={fieldClass} />
        </label>
        <div className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Kata pembuka
            <textarea name="opening_text" className={textAreaClass} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-stone-800">
            Kata penutup
            <textarea name="closing_text" className={textAreaClass} />
          </label>
        </div>
        <label className="grid gap-2 text-sm font-medium text-stone-800">
          Catatan tambahan
          <textarea name="additional_notes" className={textAreaClass} />
        </label>

        {error ? <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
        {result ? (
          <div className="rounded-md bg-emerald-50 p-4 text-sm text-emerald-800">
            Order berhasil dibuat. Kode order: <span className="font-semibold">{result.data.order_code}</span>.
            <a className="ml-2 font-semibold underline" href={result.whatsapp_redirect} target="_blank" rel="noreferrer">
              Hubungi admin
            </a>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="h-12 rounded-md bg-[#151515] px-5 text-sm font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Menyimpan..." : "Buat Order"}
        </button>
      </form>
    </div>
  );
}
