import Link from "next/link";
import { TemplatePreview } from "@/components/template-preview";
import { apiGet, Template } from "@/lib/api";

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const template = await apiGet<Template>(`/templates/${id}`);

  return (
    <div className="bg-stone-100">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:grid lg:grid-cols-[1fr_460px] lg:px-8">
        <aside className="h-fit rounded-lg border border-stone-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">Preview Template</p>
          <h1 className="mt-3 text-3xl font-semibold text-stone-950">{template.name}</h1>
          <p className="mt-3 text-sm leading-6 text-stone-600">{template.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {template.styles?.map((style) => (
              <span key={style} className="rounded-md bg-[#fbfaf6] px-3 py-1.5 text-xs font-semibold text-stone-700">
                {style}
              </span>
            ))}
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <Link
              href={`/order?template=${template.id}`}
              className="inline-flex h-11 items-center justify-center rounded-md bg-[#151515] px-4 text-sm font-semibold text-white"
            >
              Pesan Template Ini
            </Link>
            <Link
              href={`/templates/${template.id}`}
              className="inline-flex h-11 items-center justify-center rounded-md border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-950"
            >
              Detail Template
            </Link>
          </div>
        </aside>

        <div className="mx-auto w-full max-w-[460px]">
          <TemplatePreview template={template} framed />
        </div>
      </div>
    </div>
  );
}
