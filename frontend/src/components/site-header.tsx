"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-md bg-[#151515] text-sm font-semibold text-[#d6b56d]">
            {siteConfig.brand.shortName}
          </span>
          <span className="text-lg font-semibold text-stone-950">{siteConfig.brand.name}</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-stone-600 md:flex">
          {siteConfig.publicNav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-stone-950">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/templates"
          className="hidden h-10 items-center justify-center rounded-md bg-[#151515] px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2a2a2a] sm:inline-flex"
        >
          Mulai
        </Link>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex size-10 items-center justify-center rounded-md border border-stone-200 text-stone-950 md:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open ? (
        <nav className="border-t border-stone-200 bg-white px-4 py-3 md:hidden">
          <div className="grid gap-2">
            {siteConfig.publicNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-sm font-semibold text-stone-700 hover:bg-[#fbfaf6]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/templates"
              onClick={() => setOpen(false)}
              className="rounded-md bg-[#151515] px-3 py-3 text-center text-sm font-semibold text-white"
            >
              Lihat Template
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
