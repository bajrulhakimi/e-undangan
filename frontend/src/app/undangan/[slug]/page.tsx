import { CalendarDays, Gift, MapPin, MessageCircle, Music2 } from "lucide-react";
import { apiGet, Invitation } from "@/lib/api";

export default async function InvitationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data } = await apiGet<{ data: Invitation }>(`/invitations/${slug}`);
  const order = data.order;

  return (
    <div className="bg-[#fbfaf6]">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.26em] text-[#9b7b36]">{order.event_name}</p>
        <h1 className="mt-5 font-serif text-6xl font-semibold leading-none text-stone-950">{order.primary_names}</h1>
        <p className="mt-6 text-stone-600">{order.opening_text ?? "Dengan penuh rasa syukur, kami mengundang Anda untuk hadir di acara kami."}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm shadow-sm">
            <CalendarDays size={17} /> {new Date(order.event_date).toLocaleDateString("id-ID", { dateStyle: "full" })}
          </span>
          {order.music ? (
            <span className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm shadow-sm">
              <Music2 size={17} /> {order.music.title}
            </span>
          ) : null}
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
          <MapPin className="text-[#9b7b36]" />
          <h2 className="mt-4 text-2xl font-semibold text-stone-950">Detail Acara</h2>
          <div className="mt-4 grid gap-2 text-sm leading-6 text-stone-700">
            <p>{order.event_time ? `Pukul ${order.event_time}` : "Waktu menyusul"}</p>
            <p className="font-semibold text-stone-950">{order.venue_name}</p>
            <p>{order.venue_address}</p>
          </div>
          {order.google_maps_url ? (
            <a className="mt-5 inline-flex h-10 items-center rounded-md bg-[#151515] px-4 text-sm font-semibold text-white" href={order.google_maps_url} target="_blank" rel="noreferrer">
              Buka Google Maps
            </a>
          ) : null}
        </div>

        <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm">
          <Gift className="text-[#9b7b36]" />
          <h2 className="mt-4 text-2xl font-semibold text-stone-950">Amplop Digital</h2>
          {data.digital_gifts?.length ? (
            <div className="mt-4 grid gap-3">
              {data.digital_gifts.map((gift) => (
                <div key={gift.id} className="rounded-md bg-[#fbfaf6] p-3 text-sm">
                  <p className="font-semibold">{gift.bank_name}</p>
                  <p>{gift.account_number}</p>
                  <p>{gift.account_holder}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm leading-6 text-stone-600">Informasi hadiah digital belum tersedia.</p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold text-stone-950">Buku Tamu</h2>
        <div className="mt-6 grid gap-3 text-left">
          {data.guest_books?.length ? data.guest_books.map((guest) => (
            <div key={guest.id} className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
              <p className="font-semibold text-stone-950">{guest.guest_name}</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">{guest.message}</p>
            </div>
          )) : <p className="text-sm text-stone-600">Belum ada ucapan.</p>}
        </div>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`Buka undangan ${order.primary_names}: ${slug}`)}`}
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-md bg-[#151515] px-5 text-sm font-semibold text-white"
        >
          <MessageCircle size={17} /> Share WhatsApp
        </a>
      </section>
    </div>
  );
}
