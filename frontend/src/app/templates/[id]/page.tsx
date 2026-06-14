import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { apiGet, formatRupiah, Template } from "@/lib/api";
import { getTemplateVisual } from "@/lib/template-visual";

export default async function TemplateDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const template = await apiGet<Template>(`/templates/${id}`);
  const price = template.discount_price ?? template.price;
  const visual = getTemplateVisual(template);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <div className="aspect-[4/3] rounded-md p-6" style={{ background: visual.gradient }}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-md border border-white/70 bg-white/85 p-7 shadow-sm">
              <div
                className="absolute -right-16 -top-16 size-48 rounded-full border-[26px] opacity-20"
                style={{ borderColor: visual.accent }}
              />
              <div
                className="absolute -bottom-10 left-8 h-28 w-52 rotate-[-8deg] rounded-t-full border-t-[12px] opacity-25"
                style={{ borderColor: visual.accent }}
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em]" style={{ color: visual.accent }}>
                  {template.category?.name}
                </p>
                <h1 className="mt-4 font-serif text-5xl font-semibold text-stone-950">{template.name}</h1>
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-900">{visual.motif}</p>
                <p className="mt-2 max-w-md text-sm leading-6 text-stone-600">{template.description}</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">Detail Template</p>
          <h2 className="mt-3 text-4xl font-semibold text-stone-950">{template.name}</h2>
          <p className="mt-4 text-sm leading-6 text-stone-600">{template.description}</p>
          <div className="mt-6 flex items-end gap-3">
            <span className="text-3xl font-semibold text-stone-950">{formatRupiah(price)}</span>
            {template.discount_price ? (
              <span className="pb-1 text-sm text-stone-500 line-through">{formatRupiah(template.price)}</span>
            ) : null}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/order?template=${template.id}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#151515] px-5 text-sm font-semibold text-white"
            >
              Pesan Sekarang <ArrowRight size={17} />
            </Link>
            <Link
              href={`/preview/${template.id}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-5 text-sm font-semibold text-stone-950"
            >
              Lihat Demo <ExternalLink size={17} />
            </Link>
          </div>

          <div className="mt-8 rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
            <p className="font-semibold text-stone-950">Bisa custom</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {[
                "Nama acara",
                "Nama utama",
                "Tanggal dan waktu",
                "Lokasi dan Google Maps",
                "Foto dan galeri",
                "Musik MP3",
                "Kata-kata undangan",
                "Amplop digital",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm text-stone-700">
                  <CheckCircle2 size={17} className="text-[#9b7b36]" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
