"use client";

import { BarChart3, ClipboardList, Clock3, LayoutGrid, PackageCheck, Users } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { adminFetch } from "@/lib/admin";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

type Dashboard = {
  total_orders: number;
  new_orders: number;
  processing_orders: number;
  completed_orders: number;
  total_templates: number;
  total_customers: number;
  recent_orders: { id: number; order_code: string; customer_name: string; status: string }[];
};

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    adminFetch<Dashboard>("/dashboard").then(setDashboard).catch((err) => setError(err.message));
  }, []);

  if (error) return <AdminShell><p className="rounded-md bg-red-50 p-4 text-sm text-red-700">{error}</p></AdminShell>;
  if (!dashboard) return <AdminShell><p className="text-sm text-stone-600">Memuat dashboard...</p></AdminShell>;

  const stats: [string, number, LucideIcon, string][] = [
    ["Total pesanan", dashboard.total_orders, ClipboardList, "bg-stone-950 text-white"],
    ["Pesanan baru", dashboard.new_orders, Clock3, "bg-amber-100 text-amber-800"],
    ["Diproses", dashboard.processing_orders, BarChart3, "bg-sky-100 text-sky-800"],
    ["Selesai", dashboard.completed_orders, PackageCheck, "bg-emerald-100 text-emerald-800"],
    ["Template", dashboard.total_templates, LayoutGrid, "bg-violet-100 text-violet-800"],
    ["Customer", dashboard.total_customers, Users, "bg-rose-100 text-rose-800"],
  ];

  return (
    <AdminShell>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(([label, value, Icon, color]) => (
          <div key={String(label)} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-stone-500">{String(label)}</p>
                <p className="mt-2 text-3xl font-semibold text-stone-950">{Number(value)}</p>
              </div>
              <div className={`flex size-11 items-center justify-center rounded-md ${String(color)}`}>
                <Icon size={21} />
              </div>
            </div>
            <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full w-2/3 rounded-full bg-[#d6b56d]" />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-stone-950">Order terbaru</h2>
            <Link href="/admin/orders" className="rounded-md border border-stone-300 px-3 py-2 text-xs font-semibold">
              Kelola order
            </Link>
          </div>
          <div className="mt-4 grid gap-3">
            {dashboard.recent_orders.map((order) => (
              <div key={order.id} className="flex flex-col justify-between gap-3 rounded-lg border border-stone-100 bg-[#fbfaf6] p-4 text-sm sm:flex-row sm:items-center">
                <div>
                  <p className="font-semibold text-stone-950">{order.order_code}</p>
                  <p className="mt-1 text-stone-600">{order.customer_name}</p>
                </div>
                <span className="w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold text-stone-700 shadow-sm">
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-stone-950 p-5 text-white shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#d6b56d]">Workflow</p>
          <h2 className="mt-3 text-2xl font-semibold">Proses pesanan hari ini</h2>
          <div className="mt-5 grid gap-3 text-sm text-stone-300">
            <p className="rounded-md bg-white/10 p-3">1. Cek pembayaran baru dan konfirmasi transfer.</p>
            <p className="rounded-md bg-white/10 p-3">2. Lengkapi data acara, foto, musik, dan slug undangan.</p>
            <p className="rounded-md bg-white/10 p-3">3. Buat link undangan lalu kirim ke customer.</p>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem("admin_token")) {
      router.replace("/admin");
    }
  }, [router]);

  function logout() {
    localStorage.removeItem("admin_token");
    router.push("/admin");
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#f5f2ea]">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="h-fit rounded-lg bg-stone-950 p-5 text-white shadow-xl lg:sticky lg:top-24">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-md bg-[#d6b56d] font-bold text-stone-950">U</span>
            <div>
              <p className="font-semibold">Undangin Admin</p>
              <p className="text-xs text-stone-400">Control center</p>
            </div>
          </div>
          <nav className="mt-7 grid gap-2 text-sm font-semibold">
            {siteConfig.adminNav.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  className={`rounded-md px-3 py-3 hover:bg-white/10 hover:text-white ${
                    active ? "bg-white/10 text-white" : "text-stone-300"
                  }`}
                  href={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              onClick={logout}
              className="mt-3 rounded-md border border-white/10 px-3 py-3 text-left text-stone-300 hover:bg-white/10 hover:text-white"
            >
              Logout
            </button>
          </nav>
        </aside>

        <section>
          <div className="mb-6 overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">Admin Panel</p>
                <h1 className="mt-3 text-4xl font-semibold text-stone-950">Dashboard</h1>
                <p className="mt-2 text-sm text-stone-600">Kelola template, pesanan, musik, pembayaran, dan link undangan.</p>
              </div>
              <div className="rounded-md bg-[#fbfaf6] px-4 py-3 text-sm font-semibold text-stone-700">
                MySQL e_undangan
              </div>
            </div>
          </div>
          {children}
        </section>
      </div>
    </div>
  );
}
