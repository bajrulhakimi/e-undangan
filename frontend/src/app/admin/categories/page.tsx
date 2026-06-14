"use client";

import { FormEvent, useEffect, useState } from "react";
import { Plus, RefreshCw, Tag } from "lucide-react";
import { Category } from "@/lib/api";
import { adminFetch } from "@/lib/admin";
import { AdminShell } from "../dashboard/page";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function loadCategories() {
    adminFetch<{ data: Category[] }>("/categories")
      .then((data) => setCategories(data.data))
      .catch((err) => setError(err.message));
  }

  useEffect(loadCategories, []);

  async function createCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const form = new FormData(event.currentTarget);

    try {
      await adminFetch("/categories", {
        method: "POST",
        body: JSON.stringify({
          name: form.get("name"),
          slug: form.get("slug") || undefined,
          description: form.get("description") || undefined,
          is_active: true,
        }),
      });
      event.currentTarget.reset();
      setMessage("Kategori berhasil ditambahkan.");
      loadCategories();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menambah kategori.");
    }
  }

  return (
    <AdminShell>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-stone-950">Kelola Kategori</h2>
          <p className="mt-1 text-sm text-stone-600">Tambah kategori acara agar katalog template lebih fleksibel.</p>
        </div>
        <button onClick={loadCategories} className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-4 text-sm font-semibold">
          <RefreshCw size={17} /> Refresh
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <form onSubmit={createCategory} className="h-fit rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-stone-950">Tambah Kategori</h3>
          <div className="mt-4 grid gap-3">
            <input name="name" required placeholder="Nama kategori" className="h-11 rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-[#9b7b36]" />
            <input name="slug" placeholder="slug-opsional" className="h-11 rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-[#9b7b36]" />
            <textarea name="description" placeholder="Deskripsi" className="min-h-24 rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:border-[#9b7b36]" />
            <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-stone-950 text-sm font-semibold text-white">
              <Plus size={17} /> Simpan Kategori
            </button>
          </div>
          {message ? <p className="mt-3 text-sm font-medium text-emerald-700">{message}</p> : null}
          {error ? <p className="mt-3 text-sm font-medium text-red-700">{error}</p> : null}
        </form>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <article key={category.id} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
              <Tag className="text-[#9b7b36]" />
              <h3 className="mt-4 font-semibold text-stone-950">{category.name}</h3>
              <p className="mt-1 text-sm text-stone-500">/{category.slug}</p>
              <p className="mt-3 text-sm leading-6 text-stone-600">{category.description ?? "Belum ada deskripsi."}</p>
            </article>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
