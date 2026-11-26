import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteAnggotaAction } from "@/actions/admin";
import { UserPlus, Trash2, DoorOpen, Users } from "lucide-react";

export default async function AdminAnggotaPage() {
  const anggotaList = await prisma.anggota.findMany({
    include: { user: true },
    orderBy: { id_anggota: "asc" },
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Daftar Anggota</h2>
          <p className="text-slate-500 text-sm">
            Kelola informasi data akun dan nomor kamar seluruh penghuni
          </p>
        </div>
        <Link
          href="/admin/anggota/tambah"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-4 py-2.5 rounded-xl shadow-sm transition"
        >
          <UserPlus className="w-4 h-4" /> Tambah Anggota Baru
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase font-bold border-b border-slate-100">
                <th className="py-3.5 px-5 text-center w-16">No</th>
                <th className="py-3.5 px-4">Nama Lengkap</th>
                <th className="py-3.5 px-4">Username</th>
                <th className="py-3.5 px-4">Nomor Kamar</th>
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4 text-center w-24">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {anggotaList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <Users className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    Belum ada data anggota yang terdaftar.
                  </td>
                </tr>
              ) : (
                anggotaList.map((row, idx) => {
                  const deleteWithId = deleteAnggotaAction.bind(
                    null,
                    row.id_anggota
                  );
                  return (
                    <tr key={row.id_anggota} className="hover:bg-slate-50/70">
                      <td className="py-3.5 px-5 text-center text-slate-400 font-medium">
                        {idx + 1}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800">
                        {row.nama_lengkap}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-mono text-xs border border-slate-200">
                          {row.user.username}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">
                        <span className="inline-flex items-center gap-1.5">
                          <DoorOpen className="w-4 h-4 text-slate-400" />
                          {row.nomor_kamar}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${
                            row.user.role === "admin"
                              ? "bg-red-50 text-red-600"
                              : "bg-blue-50 text-blue-600"
                          }`}
                        >
                          {row.user.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <form action={deleteWithId}>
                          <button
                            type="submit"
                            className="text-red-500 hover:text-red-700 p-1 transition"
                            title="Hapus Anggota"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </form>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
