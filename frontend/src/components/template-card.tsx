import { ArrowUpRight, Crown, Diamond, Eye, Flower2, Gem, Home, Landmark, PlayCircle, Shield, Sparkles } from "lucide-react";
import Link from "next/link";
import { formatRupiah, Template } from "@/lib/api";
import { getTemplateVisual } from "@/lib/template-visual";

const iconMap = {
  crown: Crown,
  diamond: Diamond,
  flower: Flower2,
  gem: Gem,
  home: Home,
  landmark: Landmark,
  shield: Shield,
  sparkles: Sparkles,
};

export function TemplateCard({ template }: { template: Template }) {
  const price = template.discount_price ?? template.price;
  const visual = getTemplateVisual(template);
  const MotifIcon = iconMap[visual.icon as keyof typeof iconMap] ?? Sparkles;

  return (
    <article className="group overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/templates/${template.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden p-5" style={{ background: visual.gradient }}>
          <div className="template-shine absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100" />
          <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-md border border-white/70 bg-white/85 p-5 shadow-sm">
            <div
              className="animate-float-slow absolute -right-10 -top-10 size-32 rounded-full border-[18px] opacity-20"
              style={{ borderColor: visual.accent }}
            />
            <div
              className="animate-float-soft absolute -bottom-8 left-6 h-20 w-36 rotate-[-8deg] rounded-t-full border-t-8 opacity-25"
              style={{ borderColor: visual.accent }}
            />
            <div
              className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full text-white shadow-lg"
              style={{ backgroundColor: visual.accent }}
            >
              <MotifIcon size={21} />
            </div>
            <div className="absolute bottom-4 right-4 rounded-full bg-stone-950/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
              {visual.ornament}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: visual.accent }}>
                {template.category?.name ?? "Template"}
              </p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight text-stone-950">
                {template.name}
              </h3>
            </div>
            <div className="grid gap-2 text-sm text-stone-600">
              <span className="font-medium text-stone-800">{visual.motif}</span>
              <span>{template.styles?.slice(0, 3).join(" / ")}</span>
              <span className="font-semibold text-stone-950">{formatRupiah(price)}</span>
            </div>
          </div>
        </div>
      </Link>
      <div className="grid gap-3 p-4">
        <Link
          href={`/preview/${template.id}`}
          className="preview-cta inline-flex h-12 items-center justify-center gap-2 rounded-md text-sm font-bold text-white shadow-lg transition hover:scale-[1.01]"
          style={{ background: visual.gradient }}
        >
          <Eye size={18} /> Preview Template <PlayCircle size={18} />
        </Link>
        <div className="flex items-center justify-between gap-3">
          <Link href={`/templates/${template.id}`} className="text-sm font-semibold text-stone-950">
            Detail
          </Link>
          <Link
            href={`/order?template=${template.id}`}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-[#151515] px-4 text-sm font-semibold text-white"
          >
            Pesan <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
