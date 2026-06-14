import Link from "next/link";
import { apiGet, Category, Template } from "@/lib/api";
import { TemplateCard } from "@/components/template-card";
import { siteConfig } from "@/lib/site-config";

export default async function TemplatesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; style?: string }>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();
  if (params.category) query.set("category", params.category);
  if (params.style) query.set("style", params.style);

  const [categories, templates] = await Promise.all([
    apiGet<Category[]>("/categories"),
    apiGet<{ data: Template[] }>(`/templates?per_page=24&${query.toString()}`),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">Marketplace</p>
        <h1 className="text-4xl font-semibold text-stone-950">Template Undangan</h1>
        <p className="max-w-2xl text-sm leading-6 text-stone-600">
          Filter template berdasarkan kategori dan style, lalu preview sebelum melakukan pemesanan.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-semibold text-stone-950">Kategori</p>
          <div className="mt-3 grid gap-2">
            <Link href="/templates" className="text-sm text-stone-600 hover:text-stone-950">
              Semua kategori
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/templates?category=${category.slug}`}
                className="text-sm text-stone-600 hover:text-stone-950"
              >
                {category.name}
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm font-semibold text-stone-950">Style</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {siteConfig.templateStyles.map((style) => (
              <Link
                key={style}
                href={`/templates?style=${style}`}
                className="rounded-md border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-700"
              >
                {style}
              </Link>
            ))}
          </div>
        </aside>

        {templates.data.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {templates.data.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-stone-200 bg-white p-10 text-center text-stone-600">
            Template belum tersedia untuk filter ini.
          </div>
        )}
      </div>
    </div>
  );
}
