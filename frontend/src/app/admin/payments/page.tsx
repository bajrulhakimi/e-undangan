"use client";

import { CheckCircle2, ImageIcon, RefreshCw, XCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/admin";
import { formatRupiah } from "@/lib/api";
import { AdminShell } from "../dashboard/page";

type Payment = {
  id: number;
  method: string;
  amount: number;
  proof_path?: string | null;
  status: "pending" | "confirmed" | "rejected";
  order?: {
    id: number;
    order_code: string;
    customer_name: string;
    customer_phone: string;
    status: string;
    total_price: number;
  };
};

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [error, setError] = useState("");

  function loadPayments() {
    adminFetch<{ data: Payment[] }>("/payments")
      .then((data) => setPayments(data.data))
      .catch((err) => setError(err.message));
  }

  useEffect(loadPayments, []);

  async function updatePayment(id: number, status: "confirmed" | "rejected") {
    await adminFetch(`/payments/${id}/confirm`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    });
    loadPayments();
  }

  return (
    <AdminShell>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-stone-950">Kelola Pembayaran</h2>
          <p className="mt-1 text-sm text-stone-600">Verifikasi transfer manual dan ubah order menjadi diproses.</p>
        </div>
        <button onClick={loadPayments} className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-4 text-sm font-semibold">
          <RefreshCw size={17} /> Refresh
        </button>
      </div>
      {error ? <p className="mb-4 rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p> : null}
      <div className="grid gap-4">
        {payments.map((payment) => (
          <article key={payment.id} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
            <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-stone-950 px-3 py-1 text-xs font-semibold text-white">
                    {payment.order?.order_code ?? `PAY-${payment.id}`}
                  </span>
                  <span className="rounded-full bg-[#fbfaf6] px-3 py-1 text-xs font-semibold text-stone-700">
                    {payment.status}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-stone-950">{payment.order?.customer_name ?? "Customer"}</h3>
                <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                  <p className="rounded-md bg-[#fbfaf6] p-3">Metode<br /><span className="font-semibold text-stone-950">{payment.method}</span></p>
                  <p className="rounded-md bg-[#fbfaf6] p-3">Jumlah<br /><span className="font-semibold text-stone-950">{formatRupiah(payment.amount)}</span></p>
                  <p className="rounded-md bg-[#fbfaf6] p-3">Bukti<br /><span className="font-semibold text-stone-950">{payment.proof_path ? "Sudah upload" : "Belum upload"}</span></p>
                </div>
              </div>
              <div className="grid gap-2">
                <div className="flex min-h-28 items-center justify-center rounded-lg border border-dashed border-stone-300 bg-[#fbfaf6] text-stone-500">
                  <ImageIcon />
                </div>
                <button
                  onClick={() => updatePayment(payment.id, "confirmed")}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-emerald-700 px-3 text-sm font-semibold text-white"
                >
                  <CheckCircle2 size={16} /> Konfirmasi
                </button>
                <button
                  onClick={() => updatePayment(payment.id, "rejected")}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-red-200 bg-red-50 px-3 text-sm font-semibold text-red-700"
                >
                  <XCircle size={16} /> Tolak
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </AdminShell>
  );
}
