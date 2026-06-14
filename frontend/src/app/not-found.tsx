import { Home, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-[#151515] text-[#d6b56d]">
        <Search size={28} />
      </div>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-stone-950">Halaman tidak ditemukan</h1>
      <p className="mt-4 max-w-md text-sm leading-6 text-stone-600">
        Link yang kamu buka mungkin sudah berubah, belum dipublikasikan, atau tidak tersedia.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#151515] px-4 text-sm font-semibold text-white">
          <Home size={17} /> Kembali ke Home
        </Link>
        <Link href="/templates" className="inline-flex h-11 items-center justify-center rounded-md border border-stone-300 bg-white px-4 text-sm font-semibold text-stone-950">
          Lihat Template
        </Link>
      </div>
    </div>
  );
}
