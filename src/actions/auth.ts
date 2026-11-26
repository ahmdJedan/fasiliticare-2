"use server";

import { prisma } from "@/lib/prisma";
import { encryptSession } from "@/lib/auth";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(_prevState: { error?: string } | null, formData: FormData) {
  const username = (formData.get("username") as string)?.trim();
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { error: "Username dan password wajib diisi." };
  }

  const user = await prisma.user.findUnique({
    where: { username },
    include: { anggota: true },
  });

  if (!user) {
    return { error: "Username atau password salah." };
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return { error: "Username atau password salah." };
  }

  const sessionToken = await encryptSession({
    id_user: user.id_user,
    username: user.username,
    role: user.role === "admin" ? "admin" : "user",
    id_anggota: user.anggota?.id_anggota ?? null,
    nomor_kamar: user.anggota?.nomor_kamar ?? null,
    nama_lengkap: user.anggota?.nama_lengkap ?? null,
  });

  const cookieStore = await cookies();
  cookieStore.set("fasiliticare_session", sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 hari
  });

  if (user.role === "admin") {
    redirect("/admin/home");
  } else {
    redirect("/user/home");
  }
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("fasiliticare_session");
  redirect("/login");
}
