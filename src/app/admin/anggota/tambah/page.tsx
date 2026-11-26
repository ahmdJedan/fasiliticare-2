"use client";

import { useActionState } from "react";
import Link from "next/link";
import { createAnggotaAction } from "@/actions/admin";
import { ArrowLeft } from "lucide-react";

export default function TambahAnggotaPage() {
  const [state, formAction, isPending] = useActionState(
    createAnggotaAction,
    null
  );

  return (
    <div className="max-w-md mx-auto mt-4">
      <div className="mb-4">
        <Link
          href="/admin/anggota"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Anggota
        </Link>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        <div className="text-center mb-6">
          <div className="w-11 h-11 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center mx-auto mb-2">
            FP
          </div>
          <h4 className="font-bold text-lg text-slate-900">Fasiliticare</h4>
          <p className="text-slate-400 text-xs">Kost Villa Tembalang C3</p>
        </div>

        <div className="mb-5">
          <h5 className="font-bold text-slate-800">Tambah Akun Penghuni</h5>
          <p className="text-slate-400 text-xs">
            Silakan isi data untuk pendaftaran penghuni kos.
          </p>
        </div>

        {state?.error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
              Nama Lengkap
            </label>
            <input
              type="text"
              name="nama_lengkap"
              required
              placeholder="Masukkan nama sesuai KTP"
              className="w-full bg-slate-100 focus:bg-white border-2 border-transparent focus:border-blue-600 rounded-xl px-4 py-2.5 text-sm outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
              Username
            </label>
            <input
              type="text"
              name="username"
              required
              placeholder="Contoh: rudi_pro"
              className="w-full bg-slate-100 focus:bg-white border-2 border-transparent focus:border-blue-600 rounded-xl px-4 py-2.5 text-sm outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
              Nomor Kamar
            </label>
            <input
              type="text"
              name="nomor_kamar"
              required
              placeholder="Contoh: B-09 atau A-12"
              className="w-full bg-slate-100 focus:bg-white border-2 border-transparent focus:border-blue-600 rounded-xl px-4 py-2.5 text-sm outline-none transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              placeholder="Min. 3 karakter"
              className="w-full bg-slate-100 focus:bg-white border-2 border-transparent focus:border-blue-600 rounded-xl px-4 py-2.5 text-sm outline-none transition"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-full shadow-sm transition mt-2"
          >
            {isPending ? "Menyimpan..." : "Daftar Sekarang"}
          </button>
        </form>
      </div>
    </div>
  );
}
