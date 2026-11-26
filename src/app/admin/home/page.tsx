import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import {
  Clock,
  CheckCircle2,
  MessageSquareText,
  ChevronRight,
  Zap,
  Droplet,
  Wrench,
  Package,
} from "lucide-react";

export default async function AdminHomePage() {
  const session = await getSession();

  const [totalAduan, diproses, selesai, aduanTerbaru] = await Promise.all([
    prisma.aduan.count(),
    prisma.aduan.count({ where: { id_status: 2 } }),
    prisma.aduan.count({ where: { id_status: 3 } }),
    prisma.aduan.findMany({
      include: { anggota: true, kategori: true, status: true },
      orderBy: { waktu_aduan: "desc" },
      take: 3,
    }),
  ]);

  const getCategoryIcon = (nama: string) => {
    const lower = nama.toLowerCase();
    if (lower === "listrik") return <Zap className="w-5 h-5 text-blue-600" />;
    if (lower === "air") return <Droplet className="w-5 h-5 text-blue-600" />;
    if (lower === "perbaikan") return <Wrench className="w-5 h-5 text-blue-600" />;
    return <Package className="w-5 h-5 text-blue-600" />;
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-[#4e73df] to-[#224abe] text-white p-8 md:p-10 shadow-sm mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">
          Halo, {session?.username}! 👋
        </h2>
        <p className="text-blue-100 text-sm md:text-base leading-relaxed">
          Ada kendala yang mungkin sudah dilaporkan oleh penghuni.
          <br />
          Silakan cek dan tindak lanjuti aduan penghuni Anda.
        </p>
      </div>

      {/* Statistik Ringkas */}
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
            <MessageSquareText className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-bold uppercase text-slate-400">
              Total Aduan Masuk
            </div>
            <div className="text-2xl font-bold text-slate-800">{totalAduan}</div>
          </div>
        </div>
      </div>

      {/* Daftar Aduan Terbaru */}
      <div className="flex justify-between items-center mb-4">
        <h5 className="text-lg font-bold text-slate-800">Aduan Terbaru</h5>
        <Link
          href="/admin/dashboard"
          className="text-blue-600 hover:text-blue-700 text-sm font-bold flex items-center gap-1"
        >
          Lihat Semua <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="space-y-3">
        {aduanTerbaru.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center text-slate-400 border border-slate-100">
            Belum ada aduan terbaru.
          </div>
        ) : (
          aduanTerbaru.map((aduan) => {
            const badgeStyle =
              aduan.id_status === 1
                ? "bg-amber-50 text-amber-600"
                : aduan.id_status === 2
                ? "bg-blue-50 text-blue-600"
                : "bg-emerald-50 text-emerald-600";

            return (
              <Link
                key={aduan.id_aduan}
                href={`/admin/aduan/${aduan.id_aduan}`}
                className="block bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:-translate-y-0.5 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-50 rounded-xl">
                      {getCategoryIcon(aduan.kategori.nama_kategori)}
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400">
                        ID: #{aduan.id_aduan} •{" "}
                        {new Date(aduan.waktu_aduan).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                      <h6 className="font-bold text-slate-800 text-sm md:text-base">
                        {aduan.kategori.nama_kategori} - Kamar{" "}
                        {aduan.anggota.nomor_kamar}
                      </h6>
                      <p className="text-slate-500 text-xs line-clamp-1">
                        {aduan.deskripsi_masalah}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${badgeStyle}`}
                  >
                    {aduan.status.nama_status}
                  </span>
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
