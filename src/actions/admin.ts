"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function requireAdmin() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    throw new Error("Akses ditolak. Hanya Admin yang diizinkan.");
  }
  return session;
}

export async function updateAduanStatusAction(id_aduan: number, id_status: number) {
  await requireAdmin();

  await prisma.aduan.update({
    where: { id_aduan },
    data: { id_status },
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/home");
  revalidatePath(`/admin/aduan/${id_aduan}`);
  return { success: true };
}

export async function deleteAduanAction(id_aduan: number) {
  await requireAdmin();

  await prisma.aduan.delete({
    where: { id_aduan },
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/home");
}

export async function createAnggotaAction(
  _prevState: { error?: string } | null,
  formData: FormData
) {
  await requireAdmin();

  const nama_lengkap = (formData.get("nama_lengkap") as string)?.trim();
  const username = (formData.get("username") as string)?.trim();
  const nomor_kamar = (formData.get("nomor_kamar") as string)?.trim();
  const password = formData.get("password") as string;

  if (!nama_lengkap || !username || !nomor_kamar || !password) {
    return { error: "Semua field wajib diisi." };
  }

  if (password.length < 3) {
    return { error: "Password minimal 3 karakter." };
  }

  const existing = await prisma.user.findUnique({
    where: { username },
  });

  if (existing) {
    return { error: "Username sudah terdaftar, gunakan username lain." };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.$transaction(async (tx) => {
    const newUser = await tx.user.create({
      data: {
        username,
        password: hashedPassword,
        role: "user",
      },
    });

    await tx.anggota.create({
      data: {
        id_user: newUser.id_user,
        nama_lengkap,
        nomor_kamar,
      },
    });
  });

  revalidatePath("/admin/anggota");
  redirect("/admin/anggota");
}

export async function deleteAnggotaAction(id_anggota: number) {
  await requireAdmin();

  const anggota = await prisma.anggota.findUnique({
    where: { id_anggota },
  });

  if (!anggota) return;

  await prisma.$transaction(async (tx) => {
    await tx.anggota.delete({
      where: { id_anggota },
    });
    await tx.user.delete({
      where: { id_user: anggota.id_user },
    });
  });

  revalidatePath("/admin/anggota");
}
