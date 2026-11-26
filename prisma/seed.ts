import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Seed Kategori
  const kategoris = [
    { id_kategori: 1, nama_kategori: "Listrik" },
    { id_kategori: 2, nama_kategori: "Air" },
    { id_kategori: 3, nama_kategori: "Perbaikan" },
    { id_kategori: 4, nama_kategori: "Lainnya" },
  ];

  for (const k of kategoris) {
    await prisma.kategori.upsert({
      where: { id_kategori: k.id_kategori },
      update: {},
      create: k,
    });
  }

  // Seed Status Pengerjaan
  const statuses = [
    { id_status: 1, nama_status: "Menunggu" },
    { id_status: 2, nama_status: "Diproses" },
    { id_status: 3, nama_status: "Selesai" },
    { id_status: 4, nama_status: "Dibatalkan" },
  ];

  for (const s of statuses) {
    await prisma.statusPengerjaan.upsert({
      where: { id_status: s.id_status },
      update: {},
      create: s,
    });
  }

  // Seed Admin & Contoh Penghuni
  const adminPassword = await bcrypt.hash("admin123", 10);
  const userPassword = await bcrypt.hash("user123", 10);

  await prisma.user.upsert({
    where: { username: "admin" },
    update: {
      password: adminPassword,
      role: "admin",
    },
    create: {
      username: "admin",
      password: adminPassword,
      role: "admin",
    },
  });

  const user1 = await prisma.user.upsert({
    where: { username: "penghuni1" },
    update: {
      password: userPassword,
      role: "user",
    },
    create: {
      username: "penghuni1",
      password: userPassword,
      role: "user",
      anggota: {
        create: {
          nama_lengkap: "Budi Santoso",
          nomor_kamar: "A-01",
        },
      },
    },
  });

  console.log("Seeding selesai! Akun siap digunakan:", {
    admin: "admin / admin123",
    user: `${user1.username} / user123`,
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
