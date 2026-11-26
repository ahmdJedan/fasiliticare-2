"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function createAduanAction(
  _prevState: { error?: string } | null,
  formData: FormData
) {
  const session = await getSession();
  if (!session || session.role !== "user" || !session.id_anggota) {
    return { error: "Sesi penghuni tidak valid. Silakan login ulang." };
  }

  const id_kategori = Number(formData.get("id_kategori"));
  const deskripsi_masalah = (formData.get("deskripsi_masalah") as string)?.trim();
  const file = formData.get("lampiran_foto") as File | null;

  if (!id_kategori || !deskripsi_masalah) {
    return { error: "Kategori dan deskripsi masalah wajib diisi." };
  }

  let namaFoto: string | null = null;

  if (file && file.size > 0) {
    if (file.size > 5 * 1024 * 1024) {
      return { error: "Ukuran foto maksimal 5MB." };
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      return { error: "Format foto harus JPG, PNG, atau WEBP." };
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), "public", "uploads", "aduan");
    await mkdir(uploadDir, { recursive: true });

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    namaFoto = `${Date.now()}_${safeName}`;
    await writeFile(path.join(uploadDir, namaFoto), buffer);
  }

  await prisma.aduan.create({
    data: {
      id_anggota: session.id_anggota,
      id_kategori,
      id_status: 1, // Menunggu
      deskripsi_masalah,
      lampiran_foto: namaFoto,
      waktu_aduan: new Date(),
    },
  });

  revalidatePath("/user/home");
  revalidatePath("/user/aduan/list");
  revalidatePath("/admin/home");
  revalidatePath("/admin/dashboard");
  redirect("/user/home");
}
