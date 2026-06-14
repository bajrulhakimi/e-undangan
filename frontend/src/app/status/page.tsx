"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { API_URL, formatRupiah, Order, statusLabel } from "@/lib/api";

export default function StatusPage() {
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [proofMessage, setProofMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function checkStatus(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);

    const form = new FormData(event.currentTarget);
    const query = new URLSearchParams();
    const orderCode = String(form.get("order_code") ?? "");
    const phone = String(form.get("phone") ?? "");
    if (orderCode) query.set("order_code", orderCode);
    if (phone) query.set("phone", phone);

    try {
      const response = await fetch(`${API_URL}/orders/check-status?${query.toString()}`, {
        headers: { Accept: "application/json" },
      });
      const data = await response.json();
      if (!response.ok) throw new Error("Order tidak ditemukan.");
      setOrder(data.data);
      setProofMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order tidak ditemukan.");
    } finally {
      setLoading(false);
    }
  }

  async function uploadProof(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!order) return;

    setProofMessage("");
    setError("");
    const form = new FormData(event.currentTarget);
    form.set("customer_phone", order.customer_phone);

    try {
      const response = await fetch(`${API_URL}/orders/${order.id}/payment-proof`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: form,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message ?? "Upload bukti pembayaran gagal.");
      setProofMessage("Bukti pembayaran berhasil diupload. Admin akan memverifikasi pembayaran.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload bukti pembayaran gagal.");
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">Status</p>
      <h1 className="mt-3 text-4xl font-semibold text-stone-950">Cek Status Pesanan</h1>
      <form onSubmit={checkStatus} className="mt-8 grid gap-4 rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
        <label className="grid gap-2 text-sm font-medium text-stone-800">
          Kode order
          <input name="order_code" className="h-11 rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-[#9b7b36]" />
        </label>
        <label className="grid gap-2 text-sm font-medium text-stone-800">
          Nomor WhatsApp
          <input name="phone" className="h-11 rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-[#9b7b36]" />
        </label>
        <button className="h-11 rounded-md bg-[#151515] text-sm font-semibold text-white" disabled={loading}>
          {loading ? "Mengecek..." : "Cek Status"}
        </button>
      </form>

      {error ? <p className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
      {order ? (
        <div className="mt-6 rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-stone-500">Kode order</p>
          <p className="mt-1 text-xl font-semibold text-stone-950">{order.order_code}</p>
          <div className="mt-4 grid gap-3 text-sm text-stone-700 sm:grid-cols-2">
            <p>Status: <span className="font-semibold text-stone-950">{statusLabel(order.status)}</span></p>
            <p>Total: <span className="font-semibold text-stone-950">{formatRupiah(order.total_price)}</span></p>
            <p>Pembayaran: <span className="font-semibold text-stone-950">{order.payment?.status ?? "pending"}</span></p>
          </div>
          <form onSubmit={uploadProof} className="mt-5 rounded-lg border border-dashed border-[#d6b56d] bg-[#fffdf7] p-4">
            <label className="grid gap-2 text-sm font-medium text-stone-800">
              Upload bukti transfer
              <input
                name="proof"
                type="file"
                required
                accept="image/jpeg,image/png,image/webp"
                className="block w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-[#151515] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
              />
            </label>
            <button className="mt-3 h-10 rounded-md bg-[#151515] px-4 text-sm font-semibold text-white">
              Kirim Bukti Pembayaran
            </button>
            {proofMessage ? <p className="mt-3 text-sm font-medium text-emerald-700">{proofMessage}</p> : null}
          </form>
          {order.invitation?.slug ? (
            <Link
              href={`/undangan/${order.invitation.slug}`}
              className="mt-5 inline-flex h-10 items-center rounded-md bg-[#151515] px-4 text-sm font-semibold text-white"
            >
              Buka Undangan
            </Link>
          ) : (
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex h-10 items-center rounded-md border border-stone-300 px-4 text-sm font-semibold text-stone-950"
            >
              Hubungi Admin via WhatsApp
            </a>
          )}
        </div>
      ) : null}
    </div>
  );
}
