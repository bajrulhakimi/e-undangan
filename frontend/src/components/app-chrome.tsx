"use client";

import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const isPreview = pathname.startsWith("/preview") || pathname.startsWith("/undangan");

  if (isAdmin) {
    return (
      <main className="min-h-full flex-1 bg-[#f5f2ea]">
        {children}
      </main>
    );
  }

  if (isPreview) {
    return <main className="min-h-full flex-1">{children}</main>;
  }

  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
