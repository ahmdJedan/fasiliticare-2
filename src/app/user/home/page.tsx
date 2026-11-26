import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import {
  Plus,
  Clock,
  CheckCircle2,
  MessageSquare,
  ChevronRight,
  Zap,
  Droplet,
  Package,
} from "lucide-react";

export default async function UserHomePage() {
  const session = await getSession();
  const idAnggota = session?.id_anggota ?? 0;

  const [totalAduan, diproses, selesai, aduanTerbaru] = await Promise.all([
    prisma.aduan.count({ where: { id_anggota: idAnggota } }),
    prisma.aduan.count({ where: { id_anggota: idAnggota, id_status: 2 } }),
    prisma.aduan.count({ where: { id_anggota: idAnggota, id_status: 3 } }),
    prisma.aduan.findMany({
      where: { id_anggota: idAnggota },
      include: { kategori: true, status: true },
      orderBy: { waktu_aduan: "desc" },
      take: 3,
    }),
  ]);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-[#4e73df] to-[#224abe] text-white p-8 md:p-10 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">
            Halo, {session?.username}! 👋
          </h2>
          <p className="text-blue-100 text-sm md:text-base">
            Ada kendala di kamar atau fasilitas kost? Sampaikan aduanmu,
            <br className="hidden md:inline" /> kami siap membantu dengan cepat.
          </p>
        </div>

        <Link
          href="/user/aduan/create"
          className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-bold text-sm px-5 py-3 rounded-xl shadow-sm shrink-0 transition"
        >
          <Plus className="w-4 h-4" /> Buat Aduan Baru
        </Link>
      </div>

      {/* Statistik Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase text-slate-400">
              Sedang Diproses
            </div>
            <div className="text-2xl font-bold text-slate-800">{diproses}</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase text-slate-400">
              Selesai Perbaikan
            </div>
            <div className="text-2xl font-bold text-slate-800">{selesai}</div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase text-slate-400">
              Total Aduan Anda
            </div>
            <div className="text-2xl font-bold text-slate-800">{totalAduan}</div>
          </div>
        </div>
      </div>

      {/* Aduan Terbaru */}
      <div className="flex justify-between items-center mb-4">
        <h5 className="text-lg font-bold text-slate-800">Aduan Terbaru</h5>
        <Link
          href="/user/aduan/list"
          className="text-blue-600 hover:text-blue-700 text-sm font-bold flex items-center gap-1"
        >
          Lihat Semua <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {aduanTerbaru.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-slate-200 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
            <MessageSquare className="w-8 h-8" />
          </div>
          <h5 className="font-bold text-slate-800 text-lg">Belum Ada Aduan</h5>
          <p className="text-slate-500 text-sm mt-1">
            Kamu belum pernah mengirimkan aduan fasilitas.
          </p>
          <Link
            href="/user/aduan/create"
            className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition"
          >
            Buat Aduan Pertama
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {aduanTerbaru.map((aduan) => {
            const badgeStyle =
              aduan.id_status === 1
                ? "bg-amber-50 text-amber-600"
                : aduan.id_status === 2
                ? "bg-blue-50 text-blue-600"
                : "bg-emerald-50 text-emerald-600";

            return (
              <Link
                key={aduan.id_aduan}
                href={`/user/aduan/${aduan.id_aduan}`}
                className="block bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:-translate-y-0.5 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-50 rounded-xl text-blue-600">
                      {aduan.kategori.nama_kategori === "Listrik" ? (
                        <Zap className="w-5 h-5" />
                      ) : aduan.kategori.nama_kategori === "Air" ? (
                        <Droplet className="w-5 h-5" />
                      ) : (
                        <Package className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">
                        ID: #{aduan.id_aduan} •{" "}
                        {new Date(aduan.waktu_aduan).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                      <h6 className="font-bold text-slate-800">
                        {aduan.kategori.nama_kategori} - Kamar{" "}
                        {session?.nomor_kamar ?? "-"}
                      </h6>
                      <p className="text-slate-500 text-xs line-clamp-1">
                        {aduan.deskripsi_masalah}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 ${badgeStyle}`}
                  >
                    • {aduan.status.nama_status}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
