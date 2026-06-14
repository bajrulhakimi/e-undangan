"use client";

import {
  CalendarDays,
  Gift,
  Heart,
  ImageIcon,
  MapPin,
  MessageCircle,
  Play,
  Share2,
  Sparkles,
  Video,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { Variants } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatRupiah, Template } from "@/lib/api";
import { getPremiumTheme, PremiumTheme } from "@/lib/premium-themes";
import { TemplateMusicControl } from "@/components/template-music-control";

const sampleNames: Record<string, string> = {
  minang: "Rangga & Putri",
  jawa: "Arga & Sekar",
  sunda: "Raka & Naila",
  melayu: "Fikri & Alya",
  batak: "Togar & Yohana",
  betawi: "Ridwan & Zahra",
  bali: "Made & Ayu",
  aceh: "Farhan & Cut Aisyah",
  palembang: "Rafi & Laras",
  bugis: "Andi & Nurul",
  dayak: "Bima & Kirana",
  lampung: "Rayan & Siger",
  birthday: "Nayla",
  wisuda: "Rizky Pratama",
  aqiqah: "Baby Aisyah",
  khitanan: "Rafa Alfarizi",
  engagement: "Dimas & Vira",
};

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.72, ease: "easeOut" } },
};

function sampleName(template: Template) {
  const haystack = `${template.slug} ${template.name} ${(template.styles ?? []).join(" ")}`.toLowerCase();
  const key = Object.keys(sampleNames).find((item) => haystack.includes(item));

  return key ? sampleNames[key] : "Andi & Sinta";
}

function eventLabel(template: Template) {
  const slug = template.slug.toLowerCase();

  if (slug.includes("birthday")) return "Birthday Celebration";
  if (slug.includes("wisuda")) return "Graduation Ceremony";
  if (slug.includes("aqiqah")) return "Tasyakuran Aqiqah";
  if (slug.includes("khitanan")) return "Tasyakuran Khitanan";
  if (slug.includes("engagement")) return "Engagement Day";

  return "The Wedding Of";
}

function storyFor(template: Template) {
  const slug = template.slug.toLowerCase();

  if (slug.includes("jawa")) return ["Temu keluarga", "Panggih", "Resepsi hangat"];
  if (slug.includes("minang")) return ["Maminang", "Akad", "Baralek"];
  if (slug.includes("batak")) return ["Martumpol", "Pemberkatan", "Pesta adat"];
  if (slug.includes("birthday")) return ["Morning surprise", "Dinner party", "Make a wish"];

  return ["Pertemuan pertama", "Hari bahagia", "Perayaan bersama"];
}

export function PremiumInvitationPreview({ template, framed = false }: { template: Template; framed?: boolean }) {
  const theme = useMemo(() => getPremiumTheme(template), [template]);
  const [opened, setOpened] = useState(false);
  const names = sampleName(template);
  const price = template.discount_price ?? template.price;

  return (
    <div
      className={framed ? "relative mx-auto max-w-[430px] overflow-hidden rounded-[30px] border-[10px] border-stone-950 bg-white shadow-2xl" : "min-h-screen"}
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.text,
        fontFamily: theme.fonts.body,
      }}
    >
      <AnimatePresence>{!opened ? <LoadingScreen theme={theme} /> : null}</AnimatePresence>
      <TemplateMusicControl accent={theme.colors.accent} />
      <InvitationCover theme={theme} template={template} names={names} opened={opened} onOpen={() => setOpened(true)} />

      <motion.div
        initial="hidden"
        animate={opened ? "show" : "hidden"}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11 } } }}
      >
        <QuoteSection theme={theme} />
        <CoupleProfile theme={theme} names={names} template={template} />
        <EventDetailCard theme={theme} template={template} />
        <CountdownTimer theme={theme} />
        <GoogleMapsSection theme={theme} />
        <EventSchedule theme={theme} items={storyFor(template)} />
        <LoveStoryTimeline theme={theme} items={storyFor(template)} />
        <GallerySection theme={theme} />
        <VideoSection theme={theme} />
        <RSVPForm theme={theme} />
        <WishesSection theme={theme} />
        <GiftSection theme={theme} />
        <ClosingSection theme={theme} names={names} price={price} templateId={template.id} framed={framed} />
      </motion.div>
    </div>
  );
}

function LoadingScreen({ theme }: { theme: PremiumTheme }) {
  return (
    <motion.div
      className="absolute inset-0 z-50 flex flex-col items-center justify-center px-8 text-center"
      style={{ backgroundColor: theme.colors.background }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55 } }}
    >
      <motion.div
        className="flex size-20 items-center justify-center rounded-full"
        style={{ backgroundColor: theme.colors.secondary, color: theme.colors.primary }}
        animate={{ scale: [1, 1.08, 1], rotate: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles />
      </motion.div>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.28em]" style={{ color: theme.colors.accent }}>
        Preparing invitation
      </p>
      <div className="mt-5 h-1.5 w-44 overflow-hidden rounded-full bg-black/10">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: theme.colors.accent }}
          animate={{ x: ["-100%", "120%"] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}

function InvitationCover({
  theme,
  template,
  names,
  opened,
  onOpen,
}: {
  theme: PremiumTheme;
  template: Template;
  names: string;
  opened: boolean;
  onOpen: () => void;
}) {
  const gradient = `linear-gradient(145deg, ${theme.colors.primary}, ${theme.colors.secondary})`;

  return (
    <section className="relative flex min-h-[720px] flex-col justify-between overflow-hidden px-6 py-9 text-center" style={{ background: gradient }}>
      <ThemeOrnament theme={theme} />
      <motion.div
        className="relative z-10 mx-auto rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white backdrop-blur"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {theme.name}
      </motion.div>

      <motion.div
        className={theme.coverLayout === "split-card" ? "relative z-10 rounded-[28px] bg-white/88 p-7 text-left shadow-2xl backdrop-blur" : "relative z-10"}
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-sm font-semibold uppercase tracking-[0.34em]" style={{ color: theme.coverLayout === "split-card" ? theme.colors.accent : "rgba(255,255,255,0.82)" }}>
          {eventLabel(template)}
        </p>
        <h1
          className="mt-5 font-serif text-6xl font-semibold leading-none"
          style={{ color: theme.coverLayout === "split-card" ? theme.colors.text : "#fff", fontFamily: theme.fonts.heading }}
        >
          {names}
        </h1>
        <p className="mx-auto mt-6 max-w-xs text-sm leading-6" style={{ color: theme.coverLayout === "split-card" ? theme.colors.muted : "rgba(255,255,255,0.86)" }}>
          Kepada Yth. Bapak/Ibu/Saudara/i
          <br />
          Tamu Undangan
        </p>
      </motion.div>

      <OpeningButton theme={theme} opened={opened} onOpen={onOpen} />
    </section>
  );
}

function OpeningButton({ theme, opened, onOpen }: { theme: PremiumTheme; opened: boolean; onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      className="relative z-10 mx-auto inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold shadow-2xl"
      style={{ color: theme.colors.primary }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      animate={opened ? { opacity: 0.65 } : { y: [0, -6, 0] }}
      transition={{ duration: 2.4, repeat: opened ? 0 : Infinity, ease: "easeInOut" }}
    >
      <Play size={17} /> {opened ? "Undangan Terbuka" : "Buka Undangan"}
    </motion.button>
  );
}

function SectionWrapper({ theme, children, className = "" }: { theme: PremiumTheme; children: React.ReactNode; className?: string }) {
  return (
    <motion.section variants={sectionVariants} className={`px-6 py-11 ${className}`} style={{ backgroundColor: theme.colors.background }}>
      {children}
    </motion.section>
  );
}

function QuoteSection({ theme }: { theme: PremiumTheme }) {
  return (
    <SectionWrapper theme={theme} className="text-center">
      <Sparkles className="mx-auto" style={{ color: theme.colors.accent }} />
      <h2 className="mt-4 font-serif text-4xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
        Dengan penuh syukur
      </h2>
      <p className="mx-auto mt-4 max-w-sm text-sm leading-7" style={{ color: theme.colors.muted }}>
        Cinta bukan tentang menemukan seseorang yang sempurna, tetapi tentang merayakan perjalanan
        bersama dengan hati yang tulus.
      </p>
    </SectionWrapper>
  );
}

function CoupleProfile({ theme, names, template }: { theme: PremiumTheme; names: string; template: Template }) {
  const people = names.includes("&") ? names.split("&").map((name) => name.trim()) : [names];

  return (
    <SectionWrapper theme={theme} className="grid gap-4">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.24em]" style={{ color: theme.colors.accent }}>
        {template.category?.name ?? "Acara"}
      </p>
      {people.map((person, index) => (
        <motion.div
          key={person}
          className="relative overflow-hidden p-5 text-center"
          style={{ backgroundColor: theme.colors.surface, borderRadius: theme.radius, boxShadow: theme.shadow }}
          whileHover={{ y: -4 }}
        >
          <div className="absolute -right-12 -top-12 size-32 rounded-full opacity-20" style={{ backgroundColor: theme.colors.accent }} />
          <div className="mx-auto flex size-28 items-center justify-center rounded-full text-4xl font-semibold text-white" style={{ background: `linear-gradient(145deg, ${theme.colors.primary}, ${theme.colors.accent})` }}>
            {person[0]}
          </div>
          <h3 className="mt-4 text-3xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
            {person}
          </h3>
          <p className="mt-2 text-sm leading-6" style={{ color: theme.colors.muted }}>
            {index === 0 ? "Putra/putri pertama dari keluarga tercinta" : "Putra/putri kedua dari keluarga tercinta"}
          </p>
        </motion.div>
      ))}
    </SectionWrapper>
  );
}

function EventDetailCard({ theme, template }: { theme: PremiumTheme; template: Template }) {
  return (
    <SectionWrapper theme={theme}>
      <div className="p-5" style={{ backgroundColor: theme.colors.surface, borderRadius: theme.radius, boxShadow: theme.shadow }}>
        <CalendarDays style={{ color: theme.colors.accent }} />
        <h2 className="mt-4 text-3xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
          Detail Acara
        </h2>
        <div className="mt-5 grid gap-3 text-sm leading-6" style={{ color: theme.colors.muted }}>
          <p>Sabtu, 12 Desember 2026</p>
          <p>Pukul 10.00 WIB - selesai</p>
          <p className="font-semibold" style={{ color: theme.colors.text }}>
            {template.category?.name === "Wisuda" ? "Auditorium Universitas" : "Gedung Bahagia"}
          </p>
          <p>Jl. Mawar No. 1, Jakarta</p>
        </div>
      </div>
    </SectionWrapper>
  );
}

function CountdownTimer({ theme }: { theme: PremiumTheme }) {
  return (
    <SectionWrapper theme={theme}>
      <div className="grid grid-cols-4 gap-2 text-center">
        {[
          ["120", "Hari"],
          ["08", "Jam"],
          ["45", "Menit"],
          ["12", "Detik"],
        ].map(([value, label]) => (
          <motion.div
            key={label}
            className="rounded-2xl px-2 py-4 text-white"
            style={{ backgroundColor: theme.colors.primary }}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="text-2xl font-semibold">{value}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/68">{label}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function GoogleMapsSection({ theme }: { theme: PremiumTheme }) {
  return (
    <SectionWrapper theme={theme}>
      <div className="overflow-hidden" style={{ borderRadius: theme.radius, boxShadow: theme.shadow }}>
        <div className="relative h-48" style={{ background: `linear-gradient(135deg, ${theme.colors.secondary}, ${theme.colors.accent})` }}>
          <MapPin className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white" size={42} />
          <div className="absolute inset-x-8 top-12 h-px bg-white/45" />
          <div className="absolute inset-y-8 left-1/3 w-px bg-white/35" />
          <div className="absolute inset-y-8 right-1/4 w-px bg-white/35" />
        </div>
        <div className="bg-white p-4">
          <button className="h-11 w-full rounded-full text-sm font-bold text-white" style={{ backgroundColor: theme.colors.primary }}>
            Buka Google Maps
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
}

function EventSchedule({ theme, items }: { theme: PremiumTheme; items: string[] }) {
  return (
    <SectionWrapper theme={theme}>
      <h2 className="text-center text-3xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
        Susunan Acara
      </h2>
      <div className="mt-6 grid gap-3">
        {items.map((item, index) => (
          <div key={item} className="flex items-center gap-4 rounded-2xl bg-white/75 p-4">
            <span className="flex size-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: theme.colors.accent }}>
              {index + 1}
            </span>
            <div>
              <p className="font-semibold">{item}</p>
              <p className="text-sm" style={{ color: theme.colors.muted }}>
                {index === 0 ? "09.00 WIB" : index === 1 ? "10.00 WIB" : "11.30 WIB"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function LoveStoryTimeline({ theme, items }: { theme: PremiumTheme; items: string[] }) {
  return (
    <SectionWrapper theme={theme}>
      <h2 className="text-center text-3xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
        Cerita Singkat
      </h2>
      <div className="mt-6 grid gap-4">
        {items.map((item, index) => (
          <motion.div key={item} className="rounded-3xl p-5" style={{ backgroundColor: theme.colors.surface, boxShadow: theme.shadow }} whileHover={{ x: 4 }}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: theme.colors.accent }}>
              Bab {index + 1}
            </p>
            <h3 className="mt-2 text-xl font-semibold">{item}</h3>
            <p className="mt-2 text-sm leading-6" style={{ color: theme.colors.muted }}>
              Momen sederhana yang menjadi bagian dari perjalanan dan doa baik keluarga.
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function GallerySection({ theme }: { theme: PremiumTheme }) {
  return (
    <SectionWrapper theme={theme}>
      <h2 className="text-center text-3xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
        Galeri
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-3">
        {[1, 2, 3, 4].map((item) => (
          <motion.div
            key={item}
            className="aspect-[4/5] overflow-hidden rounded-3xl"
            style={{
              background:
                item % 2 === 0
                  ? `linear-gradient(160deg, ${theme.colors.accent}, ${theme.colors.secondary})`
                  : `linear-gradient(160deg, ${theme.colors.primary}, ${theme.colors.accent})`,
              boxShadow: theme.shadow,
            }}
            whileHover={{ scale: 1.03 }}
          >
            <div className="flex h-full items-center justify-center text-white/80">
              <ImageIcon />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function VideoSection({ theme }: { theme: PremiumTheme }) {
  return (
    <SectionWrapper theme={theme}>
      <div className="p-5 text-center" style={{ backgroundColor: theme.colors.surface, borderRadius: theme.radius, boxShadow: theme.shadow }}>
        <Video className="mx-auto" style={{ color: theme.colors.accent }} />
        <h2 className="mt-4 text-2xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
          Live Streaming
        </h2>
        <p className="mx-auto mt-2 max-w-xs text-sm leading-6" style={{ color: theme.colors.muted }}>
          Link live streaming dapat ditambahkan agar tamu tetap bisa menyaksikan acara dari jauh.
        </p>
      </div>
    </SectionWrapper>
  );
}

function RSVPForm({ theme }: { theme: PremiumTheme }) {
  return (
    <SectionWrapper theme={theme}>
      <div className="p-5" style={{ backgroundColor: theme.colors.surface, borderRadius: theme.radius, boxShadow: theme.shadow }}>
        <h2 className="text-3xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
          RSVP
        </h2>
        <div className="mt-5 grid gap-3">
          <input className="h-11 rounded-full border border-black/10 bg-white px-4 text-sm outline-none" placeholder="Nama tamu" />
          <div className="grid grid-cols-2 gap-3">
            <button className="h-11 rounded-full text-sm font-bold text-white" style={{ backgroundColor: theme.colors.primary }}>
              Hadir
            </button>
            <button className="h-11 rounded-full border border-black/10 bg-white text-sm font-bold">
              Belum bisa
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function WishesSection({ theme }: { theme: PremiumTheme }) {
  return (
    <SectionWrapper theme={theme}>
      <h2 className="text-center text-3xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
        Ucapan & Doa
      </h2>
      <div className="mt-6 grid gap-3">
        {["Dina", "Rizky"].map((name) => (
          <motion.div key={name} className="rounded-3xl bg-white/82 p-4" whileHover={{ y: -3 }}>
            <p className="font-semibold">{name}</p>
            <p className="mt-2 text-sm leading-6" style={{ color: theme.colors.muted }}>
              Selamat, semoga acaranya lancar dan penuh berkah.
            </p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

function GiftSection({ theme }: { theme: PremiumTheme }) {
  return (
    <SectionWrapper theme={theme}>
      <div className="p-5" style={{ backgroundColor: theme.colors.surface, borderRadius: theme.radius, boxShadow: theme.shadow }}>
        <Gift style={{ color: theme.colors.accent }} />
        <h2 className="mt-4 text-2xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
          Kado Digital
        </h2>
        <p className="mt-3 text-sm leading-6" style={{ color: theme.colors.muted }}>
          BCA 1234567890 a.n. Keluarga Bahagia
        </p>
      </div>
    </SectionWrapper>
  );
}

function ClosingSection({
  theme,
  names,
  price,
  templateId,
  framed,
}: {
  theme: PremiumTheme;
  names: string;
  price: number;
  templateId: number;
  framed: boolean;
}) {
  return (
    <section className="relative overflow-hidden px-6 py-12 text-center text-white" style={{ background: `linear-gradient(145deg, ${theme.colors.primary}, ${theme.colors.accent})` }}>
      <ThemeOrnament theme={theme} subtle />
      <Heart className="relative z-10 mx-auto fill-white/75" />
      <h2 className="relative z-10 mt-4 text-4xl font-semibold" style={{ fontFamily: theme.fonts.heading }}>
        Terima Kasih
      </h2>
      <p className="relative z-10 mx-auto mt-3 max-w-sm text-sm leading-6 text-white/85">
        Merupakan kehormatan bagi kami apabila Anda berkenan hadir dan memberi doa restu untuk {names}.
      </p>
      <div className="relative z-10 mt-6 flex justify-center gap-3">
        <button className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold" style={{ color: theme.colors.primary }}>
          <Share2 size={16} /> Share
        </button>
        <button className="inline-flex h-10 items-center gap-2 rounded-full bg-white/15 px-4 text-sm font-bold text-white ring-1 ring-white/35">
          <MessageCircle size={16} /> WA
        </button>
      </div>
      {!framed ? (
        <div className="sticky bottom-0 z-20 mt-8 rounded-3xl bg-white/95 p-3 text-left text-stone-950 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-stone-500">Harga template</p>
              <p className="font-semibold">{formatRupiah(price)}</p>
            </div>
            <Link href={`/order?template=${templateId}`} className="inline-flex h-11 items-center rounded-full px-4 text-sm font-bold text-white" style={{ backgroundColor: theme.colors.primary }}>
              Pesan Template
            </Link>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function ThemeOrnament({ theme, subtle = false }: { theme: PremiumTheme; subtle?: boolean }) {
  const opacity = subtle ? "opacity-20" : "opacity-35";

  if (theme.ornament === "gonjong") {
    return (
      <>
        <motion.div className={`absolute left-4 top-24 h-20 w-44 ${opacity}`} style={{ borderColor: theme.colors.accent }} animate={{ y: [0, -12, 0] }} transition={{ duration: 5, repeat: Infinity }}>
          <div className="h-full w-full border-t-[16px]" style={{ clipPath: "polygon(0 100%,18% 8%,34% 100%,50% 0,66% 100%,82% 8%,100% 100%)", borderColor: theme.colors.accent }} />
        </motion.div>
      </>
    );
  }

  if (theme.ornament === "ulos") {
    return (
      <>
        <motion.div className={`absolute left-0 top-28 h-10 w-full ${opacity} invitation-pattern-band`} animate={{ x: [0, 36, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} />
        <motion.div className={`absolute bottom-28 left-0 h-10 w-full ${opacity} invitation-pattern-band`} animate={{ x: [36, 0, 36] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} />
      </>
    );
  }

  if (theme.ornament === "soft-petal" || theme.ornament === "floral-gold") {
    return (
      <>
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <motion.span
            key={item}
            className={`absolute size-5 rounded-full ${opacity}`}
            style={{ backgroundColor: theme.colors.accent, left: `${10 + item * 14}%`, top: `${16 + (item % 4) * 14}%` }}
            animate={{ y: [0, 20, 0], x: [0, 8, 0], rotate: [0, 22, 0] }}
            transition={{ duration: 5 + item * 0.3, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </>
    );
  }

  if (theme.ornament === "arch") {
    return (
      <>
        <motion.div className={`absolute -left-10 top-24 size-44 rounded-t-full border-[12px] border-b-0 ${opacity}`} style={{ borderColor: theme.colors.accent }} animate={{ rotate: [-2, 2, -2] }} transition={{ duration: 6, repeat: Infinity }} />
        <motion.div className={`absolute -right-12 bottom-28 size-52 rounded-t-full border-[12px] border-b-0 ${opacity}`} style={{ borderColor: theme.colors.accent }} animate={{ rotate: [2, -2, 2] }} transition={{ duration: 6, repeat: Infinity }} />
      </>
    );
  }

  return (
    <>
      {[0, 1, 2, 3, 4].map((item) => (
        <motion.span
          key={item}
          className={`absolute ${opacity}`}
          style={{
            left: `${12 + item * 17}%`,
            top: `${14 + (item % 3) * 21}%`,
            color: theme.colors.accent,
          }}
          animate={{ scale: [1, 1.24, 1], opacity: [0.35, 0.8, 0.35] }}
          transition={{ duration: 3.2 + item * 0.3, repeat: Infinity }}
        >
          ✦
        </motion.span>
      ))}
    </>
  );
}
