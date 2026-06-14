"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { API_URL } from "@/lib/api";
import { LockKeyhole, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch(`${API_URL}/admin/login`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message ?? "Login gagal.");
      localStorage.setItem("admin_token", data.token);
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-[calc(100vh-4rem)] bg-stone-950 lg:grid-cols-[1fr_460px]">
      <section className="relative hidden overflow-hidden p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-28 top-20 size-72 rounded-full border-[42px] border-[#d6b56d]/15" />
        <div className="absolute -right-20 bottom-16 size-80 rounded-full bg-[#d6b56d]/10 blur-3xl" />
        <div className="relative z-10">
          <span className="inline-flex size-12 items-center justify-center rounded-md bg-[#d6b56d] font-bold text-stone-950">
            U
          </span>
          <h1 className="mt-8 max-w-xl text-5xl font-semibold leading-tight">
            Kelola pesanan, template, pembayaran, dan link undangan dari satu panel.
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-stone-300">
            Area ini khusus admin. Tampilan sengaja dibuat lebih padat, operasional, dan berbeda
            dari pengalaman pelanggan.
          </p>
        </div>
        <div className="relative z-10 grid grid-cols-3 gap-3 text-sm">
          {["Template", "Order", "Payment"].map((item) => (
            <div key={item} className="rounded-lg bg-white/10 p-4 ring-1 ring-white/10">
              <ShieldCheck className="text-[#d6b56d]" size={20} />
              <p className="mt-3 font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex items-center justify-center bg-[#f5f2ea] px-4 py-10">
        <div className="w-full max-w-md">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-md bg-stone-950 text-[#d6b56d]">
              <LockKeyhole size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#9b7b36]">Admin</p>
              <h1 className="text-3xl font-semibold text-stone-950">Login Panel</h1>
            </div>
          </div>
          <form onSubmit={login} className="grid gap-4 rounded-lg border border-stone-200 bg-white p-5 shadow-xl">
            <label className="grid gap-2 text-sm font-medium text-stone-800">
              Email
              <input name="email" type="email" defaultValue="admin@undangin.test" required className="h-11 rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-[#9b7b36]" />
            </label>
            <label className="grid gap-2 text-sm font-medium text-stone-800">
              Password
              <input name="password" type="password" defaultValue="password" required className="h-11 rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-[#9b7b36]" />
            </label>
            {error ? <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p> : null}
            <button disabled={loading} className="h-11 rounded-md bg-stone-950 text-sm font-semibold text-white">
              {loading ? "Masuk..." : "Masuk"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
