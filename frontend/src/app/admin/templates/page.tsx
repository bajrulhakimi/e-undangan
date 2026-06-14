"use client";

import { Eye, LayoutTemplate, Pencil, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { formatRupiah, Template } from "@/lib/api";
import { adminFetch } from "@/lib/admin";
import { getTemplateVisual } from "@/lib/template-visual";
import { AdminShell } from "../dashboard/page";

export default function AdminTemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<{ data: Template[] }>("/templates").then((data) => setTemplates(data.data)).catch((err) => setError(err.message));
  }, []);

  return (
    <AdminShell>
      {error ? <p className="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p> : null}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-stone-950">Template Undangan</h2>
          <p className="mt-1 text-sm text-stone-600">{templates.length} template aktif dan siap dijual.</p>
        </div>
        <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-stone-950 px-4 text-sm font-semibold text-white">
          <Plus size={17} /> Tambah Template
        </button>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {templates.map((template) => {
          const visual = getTemplateVisual(template);

          return (
            <article key={template.id} className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="grid sm:grid-cols-[180px_1fr]">
                <div className="relative min-h-44 overflow-hidden p-4" style={{ background: visual.gradient }}>
                  <div className="template-shine absolute inset-0 opacity-60" />
                  <div className="absolute -right-10 -top-10 size-28 rounded-full border-[16px] border-white/25" />
                  <div className="relative flex h-full flex-col justify-between rounded-md bg-white/85 p-4">
                    <LayoutTemplate style={{ color: visual.accent }} />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: visual.accent }}>
                        {visual.motif}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-stone-950">{template.category?.name}</p>
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-stone-950">{template.name}</h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">{template.description}</p>
                    </div>
                    <span className="rounded-full bg-[#fbfaf6] px-3 py-1 text-xs font-semibold text-stone-700">
                      {template.is_popular ? "Populer" : "Aktif"}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {template.styles?.slice(0, 4).map((style) => (
                      <span key={style} className="rounded-md border border-stone-200 px-2.5 py-1 text-xs font-medium text-stone-600">
                        {style}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <p className="text-lg font-semibold text-stone-950">{formatRupiah(template.discount_price ?? template.price)}</p>
                    <div className="flex gap-2">
                      <Link href={`/preview/${template.id}`} className="inline-flex h-10 items-center gap-2 rounded-md border border-stone-300 px-3 text-sm font-semibold">
                        <Eye size={16} /> Preview
                      </Link>
                      <button className="inline-flex h-10 items-center gap-2 rounded-md bg-stone-950 px-3 text-sm font-semibold text-white">
                        <Pencil size={16} /> Edit
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </AdminShell>
  );
}
