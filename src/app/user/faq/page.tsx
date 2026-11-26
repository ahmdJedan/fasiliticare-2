"use client";

import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "Berapa lama waktu penanganan aduan?",
    a: "Kami berkomitmen untuk merespon aduan dalam waktu maksimal 2 jam selama jam operasional (08:00 - 20:00). Untuk pengerjaan fisik tergantung tingkat kerusakan, namun biasanya diselesaikan dalam waktu 1x24 jam.",
  },
  {
    q: "Bolehkah saya memperbaiki sendiri fasilitas yang rusak?",
    a: "Demi keamanan dan standarisasi fasilitas, kami sangat menyarankan untuk melaporkan setiap kerusakan melalui Fasiliticare agar teknisi resmi kami yang menangani. Memperbaiki sendiri tanpa izin dapat menghilangkan jaminan tanggung jawab pengelola.",
  },
  {
    q: "Apakah pengajuan aduan dikenakan biaya tambahan?",
    a: "Perbaikan kerusakan fasilitas bawaan kamar akibat pemakaian wajar tidak dikenakan biaya. Biaya hanya berlaku jika kerusakan disebabkan oleh kelalaian penghuni.",
  },
  {
    q: "Bagaimana cara memantau status pengerjaan laporan saya?",
    a: "Anda dapat memantau progres laporan secara real-time melalui menu 'Aduan Anda' dan memilih laporan terkait untuk melihat status (Diterima, Diproses, atau Selesai).",
  },
];

export default function UserFaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Pertanyaan Sering Diajukan
        </h2>
        <p className="text-slate-500 text-sm mt-1">
          Temukan jawaban cepat untuk kendala umum yang sering dihadapi penghuni
          Kost Villa Tembalang C3.
        </p>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className={`w-full flex items-center justify-between p-5 text-left font-bold text-sm transition ${
                  isOpen ? "text-blue-600" : "text-slate-800"
                }`}
              >
                <span>{item.q}</span>
                {isOpen ? (
                  <Minus className="w-4 h-4 text-blue-600 shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 text-blue-600 shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-slate-500 text-sm leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* WhatsApp CTA */}
      <div className="mt-8 rounded-3xl bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h5 className="font-bold text-lg">Masih punya pertanyaan lain?</h5>
          <p className="text-blue-100 text-xs mt-0.5">
            Tim kami selalu siap membantu Anda 24/7 untuk kendala mendesak.
          </p>
        </div>
        <a
          href="https://wa.me/6285697376203"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-bold text-sm px-5 py-2.5 rounded-full shrink-0 transition"
        >
          <MessageCircle className="w-4 h-4" /> Hubungi WhatsApp
        </a>
      </div>
    </div>
  );
}
