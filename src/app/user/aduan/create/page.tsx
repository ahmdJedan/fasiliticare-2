"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { createAduanAction } from "@/actions/user";
import {
  ArrowLeft,
  Info,
  Zap,
  Droplet,
  Wrench,
  HelpCircle,
  Camera,
  Send,
} from "lucide-react";

const CATEGORIES = [
  { id: 1, name: "Listrik", icon: Zap },
  { id: 2, name: "Air", icon: Droplet },
  { id: 3, name: "Perbaikan", icon: Wrench },
  { id: 4, name: "Lainnya", icon: HelpCircle },
];

export default function CreateAduanPage() {
  const [state, formAction, isPending] = useActionState(
    createAduanAction,
    null
  );
  const [selectedCat, setSelectedCat] = useState<number>(1);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl(null);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/user/home"
          className="text-slate-700 hover:text-slate-900 p-1"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h4 className="font-bold text-xl text-slate-900">Buat Aduan Baru</h4>
          <p className="text-slate-500 text-xs">
            Sampaikan detail kendala fasilitas Anda
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100">
        {state?.error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-50 text-red-700 text-sm">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-8">
          {/* 1. Pilih Kategori */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold uppercase text-slate-700 mb-3">
              <Info className="w-4 h-4 text-blue-600" /> Pilih Kategori
            </label>
            <input type="hidden" name="id_kategori" value={selectedCat} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = selectedCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCat(cat.id)}
                    className={`p-5 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 transition ${
                      active
                        ? "bg-indigo-50 border-blue-600 text-blue-600"
                        : "bg-slate-50 border-transparent text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="w-7 h-7" />
                    <span className="text-xs font-bold">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Deskripsi Masalah */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
              Deskripsi Masalah
            </label>
            <textarea
              name="deskripsi_masalah"
              rows={5}
              required
              placeholder="Jelaskan secara detail kendala yang dialami, misalnya: 'Kran di kamar mandi menetes terus meskipun sudah ditutup rapat'..."
              className="w-full bg-slate-50 focus:bg-white border border-slate-200 focus:border-blue-600 rounded-2xl p-4 text-sm outline-none transition"
            />
          </div>

          {/* 3. Foto Pendukung */}
          <div>
            <label className="block text-xs font-bold uppercase text-slate-700 mb-2">
              Foto Pendukung (Opsional)
            </label>
            <div className="relative border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-slate-50 hover:bg-slate-100/70 transition">
              <input
                type="file"
                name="lampiran_foto"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="max-h-44 mx-auto rounded-xl object-contain"
                />
              ) : (
                <div>
                  <Camera className="w-9 h-9 text-slate-400 mx-auto mb-2" />
                  <p className="font-bold text-sm text-slate-700">
                    Klik untuk unggah foto
                  </p>
                  <p className="text-xs text-slate-400">PNG, JPG maks 5MB</p>
                </div>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-2xl shadow-sm flex items-center justify-center gap-2 transition"
          >
            <Send className="w-4 h-4" />
            {isPending ? "Mengirim Aduan..." : "Kirim Aduan"}
          </button>
        </form>
      </div>
    </div>
  );
}
