"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { updateAduanStatusAction, deleteAduanAction } from "@/actions/admin";
import {
  Search,
  Filter,
  ExternalLink,
  Trash2,
  Calendar,
  Clock,
  BedDouble,
} from "lucide-react";

interface AduanRow {
  id_aduan: number;
  id_status: number;
  deskripsi_masalah: string;
  waktu_aduan: string;
  anggota: {
    nama_lengkap: string;
    nomor_kamar: string;
  };
  kategori: {
    nama_kategori: string;
  };
}

export default function AdminDashboardClient({
  initialAduan,
}: {
  initialAduan: AduanRow[];
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [kategoriFilter, setKategoriFilter] = useState<string>("all");
  const [showKatDropdown, setShowKatDropdown] = useState(false);
  const [isPending, startTransition] = useTransition();

  const filteredAduan = initialAduan.filter((item) => {
    const matchStatus =
      statusFilter === "all" || String(item.id_status) === statusFilter;
    const matchKategori =
      kategoriFilter === "all" ||
      item.kategori.nama_kategori.toLowerCase() === kategoriFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      item.deskripsi_masalah.toLowerCase().includes(q) ||
      item.anggota.nama_lengkap.toLowerCase().includes(q) ||
      item.anggota.nomor_kamar.toLowerCase().includes(q) ||
      item.kategori.nama_kategori.toLowerCase().includes(q);

    return matchStatus && matchKategori && matchSearch;
  });

  const handleStatusChange = (id_aduan: number, newStatus: number) => {
    startTransition(async () => {
      await updateAduanStatusAction(id_aduan, newStatus);
    });
  };

  const handleDelete = (id_aduan: number) => {
    if (!confirm("Hapus aduan ini secara permanen?")) return;
    startTransition(async () => {
      await deleteAduanAction(id_aduan);
    });
  };

  const getStatusBadgeStyle = (statusId: number) => {
    if (statusId === 1)
      return "bg-amber-50 text-amber-800 border-amber-200";
    if (statusId === 2)
      return "bg-blue-50 text-blue-800 border-blue-200";
    return "bg-emerald-50 text-emerald-800 border-emerald-200";
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      {/* Toolbar Search & Filters */}
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        {/* Search Input */}
        <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3.5 py-2 w-full md:w-[340px] focus-within:border-blue-500">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari penghuni, kamar, atau kategori..."
            className="text-sm w-full outline-none bg-transparent text-slate-700"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Category Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowKatDropdown(!showKatDropdown)}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition ${
                kategoriFilter !== "all"
                  ? "bg-blue-50 border-blue-200 text-blue-600"
                  : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
              }`}
              title="Filter Kategori"
            >
              <Filter className="w-4 h-4" />
            </button>

            {showKatDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-20">
                <div className="px-4 py-1 text-[10px] font-bold uppercase text-slate-400">
                  Pilih Kategori
                </div>
                {[
                  { id: "all", label: "Semua Kategori" },
                  { id: "listrik", label: "⚡ Listrik" },
                  { id: "air", label: "💧 Air" },
                  { id: "perbaikan", label: "🛠️ Perbaikan" },
                  { id: "lainnya", label: "📌 Lainnya" },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setKategoriFilter(cat.id);
                      setShowKatDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm transition ${
                      kategoriFilter === cat.id
                        ? "bg-indigo-600 text-white font-semibold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Status Pills */}
          {[
            { id: "all", label: "Semua Status" },
            { id: "1", label: "Menunggu" },
            { id: "2", label: "Diproses" },
            { id: "3", label: "Selesai" },
          ].map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => setStatusFilter(st.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                statusFilter === st.id
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st.label}
            </button>
          ))}
        </div>
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 text-xs uppercase font-bold">
              <th className="py-3 px-4">Penghuni</th>
              <th className="py-3 px-4">Aduan</th>
              <th className="py-3 px-4">Waktu</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredAduan.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-12 text-center text-slate-400">
                  Tidak ada data aduan yang sesuai.
                </td>
              </tr>
            ) : (
              filteredAduan.map((row) => {
                const dateObj = new Date(row.waktu_aduan);
                const tanggal = dateObj.toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                });
                const jam = dateObj.toLocaleTimeString("id-ID", {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
                  <tr
                    key={row.id_aduan}
                    className={`hover:bg-slate-50/70 transition ${
                      isPending ? "opacity-70" : ""
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center shrink-0">
                          {row.anggota.nama_lengkap.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-slate-800">
                            {row.anggota.nama_lengkap}
                          </div>
                          <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                            <BedDouble className="w-3.5 h-3.5" />
                            Kamar {row.anggota.nomor_kamar}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-600 mb-1">
                        {row.kategori.nama_kategori}
                      </span>
                      <p className="text-slate-500 text-xs line-clamp-2 max-w-md">
                        {row.deskripsi_masalah}
                      </p>
                    </td>

                    <td className="py-4 px-4 text-xs text-slate-500 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {tanggal}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {jam}
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <select
                        value={row.id_status}
                        onChange={(e) =>
                          handleStatusChange(row.id_aduan, Number(e.target.value))
                        }
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border outline-none cursor-pointer ${getStatusBadgeStyle(
                          row.id_status
                        )}`}
                      >
                        <option value={1}>Menunggu</option>
                        <option value={2}>Diproses</option>
                        <option value={3}>Selesai</option>
                      </select>
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center gap-3">
                        <Link
                          href={`/admin/aduan/${row.id_aduan}`}
                          className="text-slate-400 hover:text-blue-600 transition"
                          title="Lihat Detail"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(row.id_aduan)}
                          className="text-red-400 hover:text-red-600 transition"
                          title="Hapus Aduan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
