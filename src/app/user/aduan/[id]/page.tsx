import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import StatusStepper from "@/components/StatusStepper";
import {
  ArrowLeft,
  User,
  MapPin,
  Tag,
  Calendar,
  FileText,
  Image as ImageIcon,
} from "lucide-react";

export default async function UserDetailAduanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await getSession();
  const { id } = await params;
  const id_aduan = Number(id);
  if (isNaN(id_aduan)) notFound();

  const aduan = await prisma.aduan.findUnique({
    where: { id_aduan },
    include: { anggota: { include: { user: true } }, kategori: true, status: true },
  });

  if (!aduan || aduan.id_anggota !== session?.id_anggota) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          href="/user/aduan/list"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2 rounded-full transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Daftar
        </Link>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-100">
        <div className="flex items-center gap-2">
          <span className="text-amber-600 font-bold text-sm">
            {aduan.status.nama_status}
          </span>
          <span className="text-slate-400 text-xs">ID: #{aduan.id_aduan}</span>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mt-1">
          {aduan.kategori.nama_kategori}
        </h1>
        <p className="text-slate-500 text-sm">
          Detail informasi aduan fasilitas yang telah dilaporkan
        </p>

        <StatusStepper status={aduan.id_status} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div>
            <label className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-1">
              <User className="w-3.5 h-3.5" /> Pelapor
            </label>
            <div className="font-bold text-slate-800 text-base">
              {aduan.anggota.user.username}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-1">
              <MapPin className="w-3.5 h-3.5" /> Lokasi
            </label>
            <div className="font-bold text-slate-800 text-base">
              Kamar {aduan.anggota.nomor_kamar}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-1">
              <Tag className="w-3.5 h-3.5" /> Kategori
            </label>
            <div className="font-bold text-slate-800 text-base">
              {aduan.kategori.nama_kategori}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-1">
              <Calendar className="w-3.5 h-3.5" /> Waktu Lapor
            </label>
            <div className="font-bold text-slate-800 text-base">
              {new Date(aduan.waktu_aduan).toLocaleDateString("id-ID", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}
            </div>
            <div className="text-xs text-slate-400">
              {new Date(aduan.waktu_aduan).toLocaleTimeString("id-ID", {
                hour: "2-digit",
                minute: "2-digit",
              })}{" "}
              WIB
            </div>
          </div>
        </div>

        <hr className="my-6 border-slate-100" />

        <div className="mb-6">
          <label className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-2">
            <FileText className="w-3.5 h-3.5" /> Deskripsi Masalah
          </label>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-slate-700 text-sm whitespace-pre-line">
            {aduan.deskripsi_masalah}
          </div>
        </div>

        <div>
          <label className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-2">
            <ImageIcon className="w-3.5 h-3.5" /> Foto Pendukung
          </label>
          {aduan.lampiran_foto ? (
            <div className="max-w-md rounded-2xl overflow-hidden border border-slate-200 shadow-sm">
              <img
                src={`/uploads/aduan/${aduan.lampiran_foto}`}
                alt="Foto Lampiran Aduan"
                className="w-full max-h-80 object-cover"
              />
            </div>
          ) : (
            <div className="p-6 bg-slate-50 rounded-2xl text-center border border-dashed border-slate-200 text-slate-400 text-sm">
              Tidak ada foto pendukung yang dilampirkan.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
