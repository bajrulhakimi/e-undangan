import {
  ArrowRight,
  BadgeCheck,
  CalendarHeart,
  MapPin,
  MessageCircle,
  Music2,
  Share2,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { apiGet, Category, Template } from "@/lib/api";
import { TemplateCard } from "@/components/template-card";

const benefits = [
  { icon: CalendarHeart, title: "Praktis", text: "Data acara, countdown, RSVP, dan buku tamu dalam satu link." },
  { icon: Sparkles, title: "Bisa custom", text: "Nama, tanggal, lokasi, foto, musik, kata-kata, dan galeri." },
  { icon: Share2, title: "Mudah dibagikan", text: "Link undangan siap dikirim lewat WhatsApp dan media sosial." },
  { icon: MapPin, title: "Maps lokasi", text: "Tamu bisa langsung membuka arah menuju lokasi acara." },
  { icon: Music2, title: "Musik", text: "Pilih musik bawaan atau gunakan file MP3 milik pelanggan." },
  { icon: BadgeCheck, title: "Mobile friendly", text: "Tampilan nyaman dibuka dari HP untuk semua tamu." },
];

const faqs = [
  ["Apakah bisa request desain?", "Bisa. Pilih template terdekat, lalu tulis catatan custom saat pemesanan."],
  ["Pembayaran bagaimana?", "Tahap awal memakai transfer bank manual dan upload bukti pembayaran."],
  ["Kapan link undangan jadi?", "Admin memproses setelah pembayaran dikonfirmasi dan data acara lengkap."],
];

export default async function Home() {
  const [categories, templates] = await Promise.all([
    apiGet<Category[]>("/categories"),
    apiGet<{ data: Template[] }>("/templates?per_page=6"),
  ]);

  return (
    <>
      <section className="overflow-hidden border-b border-stone-200 bg-[#fbfaf6]">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#9b7b36]">
              Undangan online digital
            </p>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-[0.98] text-stone-950 sm:text-7xl">
              Undangin
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-600">
              Pilih template, isi data acara, upload foto dan musik, lalu admin menyiapkan
              link undangan elegan yang siap dibagikan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/templates"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#151515] px-5 text-sm font-semibold text-white"
              >
                Lihat Template <ArrowRight size={17} />
              </Link>
              <Link
                href="/order"
                className="inline-flex h-12 items-center justify-center rounded-md border border-stone-300 bg-white px-5 text-sm font-semibold text-stone-950"
              >
                Buat Undangan Sekarang
              </Link>
            </div>
          </div>
          <div className="relative min-h-[420px]">
            <Image
              src="/images/hero-invitation-mockup.png"
              alt="Mockup template undangan digital Undangin"
              fill
              priority
              className="rounded-lg object-cover shadow-2xl"
              sizes="(min-width: 1024px) 54vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">Kategori</p>
            <h2 className="mt-3 text-3xl font-semibold text-stone-950">Untuk berbagai acara</h2>
          </div>
          <Link href="/templates" className="text-sm font-semibold text-stone-950">
            Lihat semua template
          </Link>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/templates?category=${category.slug}`}
              className="rounded-lg border border-stone-200 bg-white p-4 text-sm font-semibold text-stone-800 shadow-sm hover:border-[#d6b56d]"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">Populer</p>
              <h2 className="mt-3 text-3xl font-semibold text-stone-950">Template pilihan pelanggan</h2>
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {templates.data.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
              <benefit.icon className="text-[#9b7b36]" size={24} />
              <h3 className="mt-4 text-lg font-semibold text-stone-950">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">{benefit.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-[#e9efe8] py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-stone-700">Testimoni</p>
            <blockquote className="mt-5 text-2xl font-semibold leading-snug text-stone-950">
              &ldquo;Undangannya terlihat premium, link cepat jadi, dan tamu gampang RSVP dari HP.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm font-medium text-stone-700">Dinda, pelanggan pernikahan</p>
          </div>
          <div className="grid gap-4">
            {faqs.map(([question, answer]) => (
              <div key={question} className="rounded-lg bg-white p-5 shadow-sm">
                <h3 className="font-semibold text-stone-950">{question}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">{answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 rounded-lg bg-[#151515] p-6 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-2xl font-semibold">Siap membuat undangan?</p>
            <p className="mt-2 text-sm text-stone-300">Pesan template dan lanjutkan koordinasi lewat WhatsApp admin.</p>
          </div>
          <Link
            href="/templates"
            className="inline-flex h-11 items-center gap-2 rounded-md bg-white px-4 text-sm font-semibold text-stone-950"
          >
            Pesan Sekarang <MessageCircle size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}
