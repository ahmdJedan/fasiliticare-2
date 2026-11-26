-- ============================================================================
-- SKEMA DATABASE POSTGRESQL UNTUK NEON - FASILITICARE (KOST VILLA TEMBALANG C3)
-- Dimigrasi langsung dari struktur tabel Laravel fasiliticare-ta
-- ============================================================================

-- 1. Tabel Users (Autentikasi Admin & Penghuni)
CREATE TABLE IF NOT EXISTS users (
    id_user SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user'))
);

-- 2. Tabel Anggota (Profil Penghuni Kos)
CREATE TABLE IF NOT EXISTS anggota (
    id_anggota SERIAL PRIMARY KEY,
    id_user INT UNIQUE NOT NULL REFERENCES users(id_user) ON DELETE CASCADE,
    nama_lengkap VARCHAR(255) NOT NULL,
    nomor_kamar VARCHAR(20) NOT NULL
);

-- 3. Tabel Kategori Fasilitas
CREATE TABLE IF NOT EXISTS kategori (
    id_kategori SERIAL PRIMARY KEY,
    nama_kategori VARCHAR(100) NOT NULL
);

-- 4. Tabel Status Pengerjaan Aduan
CREATE TABLE IF NOT EXISTS status_pengerjaan (
    id_status SERIAL PRIMARY KEY,
    nama_status VARCHAR(100) NOT NULL
);

-- 5. Tabel Aduan / Laporan Fasilitas
CREATE TABLE IF NOT EXISTS aduan (
    id_aduan SERIAL PRIMARY KEY,
    id_anggota INT NOT NULL REFERENCES anggota(id_anggota) ON DELETE CASCADE,
    id_kategori INT NOT NULL REFERENCES kategori(id_kategori) ON DELETE RESTRICT,
    id_status INT NOT NULL DEFAULT 1 REFERENCES status_pengerjaan(id_status) ON DELETE RESTRICT,
    deskripsi_masalah TEXT NOT NULL,
    lampiran_foto VARCHAR(255),
    waktu_aduan TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Indeks untuk mempercepat query dashboard & filter
CREATE INDEX IF NOT EXISTS idx_aduan_anggota ON aduan(id_anggota);
CREATE INDEX IF NOT EXISTS idx_aduan_status ON aduan(id_status);
CREATE INDEX IF NOT EXISTS idx_aduan_kategori ON aduan(id_kategori);
CREATE INDEX IF NOT EXISTS idx_aduan_waktu ON aduan(waktu_aduan DESC);

-- ============================================================================
-- DATA AWAL (SEEDER)
-- ============================================================================

-- Kategori default sesuai form aduan
INSERT INTO kategori (id_kategori, nama_kategori) VALUES
    (1, 'Listrik'),
    (2, 'Air'),
    (3, 'Perbaikan'),
    (4, 'Lainnya')
ON CONFLICT (id_kategori) DO NOTHING;

-- Status pengerjaan default sesuai alur stepper
INSERT INTO status_pengerjaan (id_status, nama_status) VALUES
    (1, 'Menunggu'),
    (2, 'Diproses'),
    (3, 'Selesai'),
    (4, 'Dibatalkan')
ON CONFLICT (id_status) DO NOTHING;

-- Reset sequence agar ID berikutnya tidak bentrok
SELECT setval('kategori_id_kategori_seq', (SELECT COALESCE(MAX(id_kategori), 1) FROM kategori));
SELECT setval('status_pengerjaan_id_status_seq', (SELECT COALESCE(MAX(id_status), 1) FROM status_pengerjaan));

-- Akun Default (Password plaintext sebelum hash: "admin123" dan "user123")
-- Hash dihasilkan dengan bcrypt (cost 10)
INSERT INTO users (id_user, username, password, role) VALUES
    (1, 'admin', '$2a$10$PRtLmhY6gOJnN/xQ1f6QSens4M2mVeplm20gzt5ivlQ1glo.I/3Da', 'admin'),
    (2, 'penghuni1', '$2a$10$gfYXSzITmDtnWmUtX/KgA.omkp4.LS9Dov631ZBEJJBgyxyW.Whta', 'user')
ON CONFLICT (username) DO NOTHING;

INSERT INTO anggota (id_anggota, id_user, nama_lengkap, nomor_kamar) VALUES
    (1, 2, 'Budi Santoso', 'A-01')
ON CONFLICT (id_user) DO NOTHING;

SELECT setval('users_id_user_seq', (SELECT COALESCE(MAX(id_user), 1) FROM users));
SELECT setval('anggota_id_anggota_seq', (SELECT COALESCE(MAX(id_anggota), 1) FROM anggota));
