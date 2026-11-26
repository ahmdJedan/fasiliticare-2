import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import {
  Plus,
  ChevronRight,
  Zap,
  Droplet,
  Wrench,
  Package,
} from "lucide-react";

export default async function UserAduanListPage() {
  const session = await getSession();
  const idAnggota = session?.id_anggota ?? 0;

  const aduanList = await prisma.aduan.findMany({
    where: { id_anggota: idAnggota },
    include: { kategori: true, status: true },
    orderBy: { waktu_aduan: "desc" },
  });

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="font-bold text-xl text-slate-900">Riwayat Aduan</h4>
          <p className="text-slate-500 text-xs">
            Pantau perkembangan laporan fasilitas Anda
          </p>
        </div>
        <Link
          href="/user/aduan/create"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-sm transition"
        >
          <Plus className="w-4 h-4" /> Buat Aduan
        </Link>
      </div>

      {aduanList.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
          <h5 className="text-slate-500 font-semibold">
            Belum ada aduan yang dibuat
          </h5>
        </div>
      ) : (
        <div className="space-y-3">
          {aduanList.map((item) => {
            const statusName = item.status.nama_status.toLowerCase();
            const badgeStyle =
              statusName === "menunggu"
                ? "bg-amber-50 text-amber-600 border-amber-200"
                : statusName === "diproses"
                ? "bg-blue-50 text-blue-600 border-blue-200"
                : "bg-emerald-50 text-emerald-600 border-emerald-200";

            return (
              <Link
                key={item.id_aduan}
                href={`/user/aduan/${item.id_aduan}`}
                className="block bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:-translate-y-0.5 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-blue-600 shrink-0">
                      {item.kategori.nama_kategori === "Listrik" ? (
                        <Zap className="w-6 h-6" />
                      ) : item.kategori.nama_kategori === "Air" ? (
                        <Droplet className="w-6 h-6" />
                      ) : item.kategori.nama_kategori === "Perbaikan" ? (
                        <Wrench className="w-6 h-6" />
                      ) : (
                        <Package className="w-6 h-6" />
                      )}
                    </div>

                    <div>
                      <div className="text-[11px] text-slate-400 mb-0.5">
                        ID: #{item.id_aduan} •{" "}
                        {new Date(item.waktu_aduan).toLocaleDateString("id-ID", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                      <h6 className="font-bold text-slate-800 text-sm md:text-base">
                        {item.kategori.nama_kategori} - Kamar{" "}
                        {session?.nomor_kamar ?? "-"}
                      </h6>
                      <p className="text-slate-500 text-xs line-clamp-1 max-w-md">
                        {item.deskripsi_masalah}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${badgeStyle}`}
                    >
                      • {item.status.nama_status}
                    </span>
                    <ChevronRight className="w-5 h-5 text-blue-600" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
