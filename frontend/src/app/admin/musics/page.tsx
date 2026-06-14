"use client";

import { FormEvent, useEffect, useState } from "react";
import { Music2, Plus, RefreshCw } from "lucide-react";
import { API_URL, Music } from "@/lib/api";
import { getAdminToken } from "@/lib/admin";
import { AdminShell } from "../dashboard/page";

export default function AdminMusicsPage() {
  const [musics, setMusics] = useState<Music[]>([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function loadMusics() {
    fetch(`${API_URL}/admin/musics`, {
      headers: { Accept: "application/json", Authorization: `Bearer ${getAdminToken()}` },
    })
      .then((response) => response.json())
      .then((data) => setMusics(data.data ?? []))
      .catch((err) => setError(err.message));
  }

  useEffect(loadMusics, []);

  async function createMusic(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch(`${API_URL}/admin/musics`, {
        method: "POST",
        headers: { Accept: "application/json", Authorization: `Bearer ${getAdminToken()}` },
        body: form,
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message ?? "Gagal upload musik.");
      event.currentTarget.reset();
      setMessage("Musik berhasil diupload.");
      loadMusics();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal upload musik.");
    }
  }

  return (
    <AdminShell>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold text-stone-950">Kelola Musik</h2>
          <p className="mt-1 text-sm text-stone-600">Upload musik bawaan MP3 yang bisa dipilih pelanggan.</p>
        </div>
        <button onClick={loadMusics} className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-stone-300 bg-white px-4 text-sm font-semibold">
          <RefreshCw size={17} /> Refresh
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
        <form onSubmit={createMusic} className="h-fit rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-stone-950">Upload Musik</h3>
          <div className="mt-4 grid gap-3">
            <input name="title" required placeholder="Judul musik" className="h-11 rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-[#9b7b36]" />
            <input name="artist" placeholder="Artist opsional" className="h-11 rounded-md border border-stone-300 px-3 text-sm outline-none focus:border-[#9b7b36]" />
            <input
              name="file"
              type="file"
              required
              accept="audio/mpeg,.mp3"
              className="block w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-[#151515] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
            />
            <button className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-stone-950 text-sm font-semibold text-white">
              <Plus size={17} /> Simpan Musik
            </button>
          </div>
          {message ? <p className="mt-3 text-sm font-medium text-emerald-700">{message}</p> : null}
          {error ? <p className="mt-3 text-sm font-medium text-red-700">{error}</p> : null}
        </form>

        <div className="grid gap-3 md:grid-cols-2">
          {musics.map((music) => (
            <article key={music.id} className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="flex size-12 items-center justify-center rounded-md bg-[#fbfaf6] text-[#9b7b36]">
                  <Music2 />
                </span>
                <div>
                  <h3 className="font-semibold text-stone-950">{music.title}</h3>
                  <p className="mt-1 text-sm text-stone-500">{music.artist ?? "Undangin"}</p>
                  <p className="mt-2 text-xs text-stone-500">{music.file_path}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AdminShell>
  );
}
