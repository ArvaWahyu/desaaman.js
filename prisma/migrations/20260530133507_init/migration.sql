-- CreateEnum
CREATE TYPE "StatusPengaduan" AS ENUM ('MENUNGGU', 'DIPROSES', 'SELESAI');

-- CreateEnum
CREATE TYPE "JenisDarurat" AS ENUM ('PENCURIAN', 'KEBAKARAN', 'KECELAKAAN', 'KEKERASAN', 'LAINNYA');

-- CreateEnum
CREATE TYPE "KelompokKategori" AS ENUM ('KEAMANAN', 'KEHILANGAN_DAN_PENEMUAN', 'INFRASTRUKTUR', 'LINGKUNGAN', 'PELAYANAN_DESA');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "nomorTelepon" TEXT,
    "alamat" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KategoriPengaduan" (
    "id" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "kelompok" "KelompokKategori" NOT NULL,
    "kode" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "KategoriPengaduan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pengaduan" (
    "id" TEXT NOT NULL,
    "nomorTiket" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kategoriId" TEXT NOT NULL,
    "judul" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "lokasi" TEXT,
    "fotoUrl" TEXT,
    "status" "StatusPengaduan" NOT NULL DEFAULT 'MENUNGGU',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pengaduan_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StatusPengaduanHistory" (
    "id" TEXT NOT NULL,
    "pengaduanId" TEXT NOT NULL,
    "statusSebelumnya" "StatusPengaduan",
    "statusBaru" "StatusPengaduan" NOT NULL,
    "catatan" TEXT,
    "changedBy" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "StatusPengaduanHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LaporanDarurat" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "jenis" "JenisDarurat" NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "deskripsi" TEXT,
    "status" "StatusPengaduan" NOT NULL DEFAULT 'MENUNGGU',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LaporanDarurat_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Account" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "refresh_token" TEXT,
    "access_token" TEXT,
    "expires_at" INTEGER,
    "token_type" TEXT,
    "scope" TEXT,
    "id_token" TEXT,
    "session_state" TEXT,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificationToken" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "KategoriPengaduan_kode_key" ON "KategoriPengaduan"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "Pengaduan_nomorTiket_key" ON "Pengaduan"("nomorTiket");

-- CreateIndex
CREATE INDEX "Pengaduan_userId_idx" ON "Pengaduan"("userId");

-- CreateIndex
CREATE INDEX "Pengaduan_kategoriId_idx" ON "Pengaduan"("kategoriId");

-- CreateIndex
CREATE INDEX "Pengaduan_status_idx" ON "Pengaduan"("status");

-- CreateIndex
CREATE INDEX "StatusPengaduanHistory_pengaduanId_idx" ON "StatusPengaduanHistory"("pengaduanId");

-- CreateIndex
CREATE INDEX "LaporanDarurat_userId_idx" ON "LaporanDarurat"("userId");

-- CreateIndex
CREATE INDEX "LaporanDarurat_status_idx" ON "LaporanDarurat"("status");

-- CreateIndex
CREATE INDEX "Account_userId_idx" ON "Account"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "Session_sessionToken_key" ON "Session"("sessionToken");

-- CreateIndex
CREATE INDEX "Session_userId_idx" ON "Session"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_token_key" ON "VerificationToken"("token");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_identifier_token_key" ON "VerificationToken"("identifier", "token");

-- AddForeignKey
ALTER TABLE "Pengaduan" ADD CONSTRAINT "Pengaduan_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pengaduan" ADD CONSTRAINT "Pengaduan_kategoriId_fkey" FOREIGN KEY ("kategoriId") REFERENCES "KategoriPengaduan"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StatusPengaduanHistory" ADD CONSTRAINT "StatusPengaduanHistory_pengaduanId_fkey" FOREIGN KEY ("pengaduanId") REFERENCES "Pengaduan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LaporanDarurat" ADD CONSTRAINT "LaporanDarurat_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
