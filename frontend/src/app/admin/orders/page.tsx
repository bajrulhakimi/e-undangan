"use client";

import { CheckCircle2, ExternalLink, Link2, MessageCircle, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Order, statusLabel } from "@/lib/api";
import { adminFetch } from "@/lib/admin";
import { AdminShell } from "../dashboard/page";

type AdminOrder = Order & {
  invitation?: { slug: string } | null;
  template?: { name: string };
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [error, setError] = useState("");

  function loadOrders() {
    adminFetch<{ data: AdminOrder[] }>("/orders").then((data) => setOrders(data.data)).catch((err) => setError(err.message));
  }

  useEffect(loadOrders, []);

  async function updateStatus(id: number, status: string) {
    await adminFetch(`/orders/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
    loadOrders();
  }

  async function createInvitation(id: number) {
    await adminFetch(`/orders/${id}/create-invitation`, {
      method: "POST",
      body: JSON.stringify({ is_published: true }),
    });
    loadOrders();
  }

  return (
    <AdminShell>
      {error ? <p className="mb-4 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p> : null}
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-stone-950">Kelola Pesanan</h2>
          <p className="mt-1 text-sm text-stone-600">Update status, buat link undangan, dan hubungi customer.</p>
        </div>
        <button onClick={loadOrders} className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-4 text-sm font-semibold">
          <RefreshCw size={17} /> Refresh
        </button>
      </div>
      <div className="grid gap-4">
        {orders.map((order) => (
          <article key={order.id} className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
            <div className="grid gap-0 lg:grid-cols-[1fr_320px]">
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-stone-950 px-3 py-1 text-xs font-semibold text-white">{order.order_code}</span>
                  <span className="rounded-full bg-[#fbfaf6] px-3 py-1 text-xs font-semibold text-stone-700">{statusLabel(order.status)}</span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-stone-950">{order.customer_name}</h2>
                <p className="mt-2 text-sm text-stone-600">{order.event_name} - {order.primary_names}</p>
                <div className="mt-4 grid gap-3 text-sm text-stone-600 sm:grid-cols-3">
                  <p className="rounded-md bg-[#fbfaf6] p-3">Template<br /><span className="font-semibold text-stone-950">{order.template?.name ?? "-"}</span></p>
                  <p className="rounded-md bg-[#fbfaf6] p-3">WhatsApp<br /><span className="font-semibold text-stone-950">{order.customer_phone}</span></p>
                  <p className="rounded-md bg-[#fbfaf6] p-3">Total<br /><span className="font-semibold text-stone-950">Rp {order.total_price.toLocaleString("id-ID")}</span></p>
                </div>
              </div>
              <div className="border-t border-stone-100 bg-[#fbfaf6] p-5 lg:border-l lg:border-t-0">
                <label className="grid gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
                  Status
                  <select
                    defaultValue={order.status}
                    onChange={(event) => updateStatus(order.id, event.target.value)}
                    className="h-11 rounded-md border border-stone-300 bg-white px-3 text-sm normal-case tracking-normal text-stone-950"
                  >
                    <option value="waiting_payment">Menunggu pembayaran</option>
                    <option value="processing">Diproses</option>
                    <option value="completed">Selesai</option>
                    <option value="revision">Revisi</option>
                    <option value="cancelled">Dibatalkan</option>
                  </select>
                </label>
                <div className="mt-4 grid gap-2">
                  <button
                    onClick={() => createInvitation(order.id)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-stone-950 px-3 text-sm font-semibold text-white"
                  >
                    <Link2 size={17} /> Buat Link Undangan
                  </button>
                  {order.invitation?.slug ? (
                    <Link className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-3 text-sm font-semibold" href={`/undangan/${order.invitation.slug}`}>
                      <ExternalLink size={17} /> Buka Undangan
                    </Link>
                  ) : null}
                  <a className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-3 text-sm font-semibold" href={`https://wa.me/${order.customer_phone}`} target="_blank" rel="noreferrer">
                    <MessageCircle size={17} /> WhatsApp
                  </a>
                </div>
                <p className="mt-4 flex items-center gap-2 text-xs text-stone-500">
                  <CheckCircle2 size={15} /> Perubahan status langsung tersimpan ke API.
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
