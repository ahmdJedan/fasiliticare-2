import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import AdminDashboardClient from "@/components/AdminDashboardClient";

export default async function AdminDashboardPage() {
  const session = await getSession();

  const [semuaAduan, totalAduan, menunggu, diproses, selesai] = await Promise.all([
    prisma.aduan.findMany({
      include: {
        anggota: true,
        kategori: true,
        status: true,
      },
      orderBy: { waktu_aduan: "desc" },
    }),
    prisma.aduan.count(),
    prisma.aduan.count({ where: { id_status: 1 } }),
    prisma.aduan.count({ where: { id_status: 2 } }),
    prisma.aduan.count({ where: { id_status: 3 } }),
  ]);

  const serializedAduan = semuaAduan.map((item) => ({
    id_aduan: item.id_aduan,
    id_status: item.id_status,
    deskripsi_masalah: item.deskripsi_masalah,
    waktu_aduan: item.waktu_aduan.toISOString(),
    anggota: {
      nama_lengkap: item.anggota.nama_lengkap,
      nomor_kamar: item.anggota.nomor_kamar,
    },
    kategori: {
      nama_kategori: item.kategori.nama_kategori,
    },
  }));

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-slate-800">Admin Dashboard</h1>
        <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
          {session?.username?.charAt(0).toUpperCase()}
        </div>
      </div>

      {/* Statistik Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-[#003366]">
          <div className="text-[11px] font-bold uppercase text-slate-400">
            Total Aduan
          </div>
          <div className="text-2xl font-bold text-slate-800 mt-1">
            {totalAduan}
          </div>
        </div>

        <div className="bg-amber-50/80 p-4 rounded-xl shadow-sm border-l-4 border-amber-400 text-amber-900">
          <div className="text-[11px] font-bold uppercase">Menunggu</div>
          <div className="text-2xl font-bold mt-1">{menunggu}</div>
        </div>

        <div className="bg-blue-50/80 p-4 rounded-xl shadow-sm border-l-4 border-blue-500 text-blue-900">
          <div className="text-[11px] font-bold uppercase">Diproses</div>
          <div className="text-2xl font-bold mt-1">{diproses}</div>
        </div>

        <div className="bg-emerald-50/80 p-4 rounded-xl shadow-sm border-l-4 border-emerald-500 text-emerald-900">
          <div className="text-[11px] font-bold uppercase">Selesai</div>
          <div className="text-2xl font-bold mt-1">{selesai}</div>
        </div>
      </div>

      <AdminDashboardClient initialAduan={serializedAduan} />
    </div>
  );
}
