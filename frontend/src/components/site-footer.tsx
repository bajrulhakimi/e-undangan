import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-[#151515] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-lg font-semibold">{siteConfig.brand.name}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-stone-300">
            {siteConfig.brand.description}
          </p>
        </div>
        <div className="text-sm text-stone-300">
          <p className="font-semibold text-white">Navigasi</p>
          <div className="mt-3 grid gap-2">
            {siteConfig.publicNav.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
          </div>
        </div>
        <div className="text-sm text-stone-300">
          <p className="font-semibold text-white">Kontak</p>
          <div className="mt-3 grid gap-2">
            <p>WhatsApp: {siteConfig.contact.whatsapp}</p>
            <p>Instagram: {siteConfig.contact.instagram}</p>
            <p>Email: {siteConfig.contact.email}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
