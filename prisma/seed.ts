import { PrismaClient, KelompokKategori, UserRole } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Seed Admin User
  const hashedPassword = await bcrypt.hash('admin', 10)
  await prisma.user.upsert({
    where: { email: 'admin' },
    update: {},
    create: {
      email: 'admin',
      password: hashedPassword,
      nama: 'Admin',
      role: UserRole.ADMIN,
    },
  })
  console.log('✅ Admin user created')

  // Seed Kategori Pengaduan
  const kategoriData = [
    // Keamanan
    { nama: 'Pencurian', kelompok: KelompokKategori.KEAMANAN, kode: 'PCR' },
    { nama: 'Penipuan', kelompok: KelompokKategori.KEAMANAN, kode: 'PNP' },
    { nama: 'Aktivitas Mencurigakan', kelompok: KelompokKategori.KEAMANAN, kode: 'AKM' },
    { nama: 'Vandalisme', kelompok: KelompokKategori.KEAMANAN, kode: 'VND' },

    // Kehilangan dan Penemuan
    { nama: 'Kehilangan Barang', kelompok: KelompokKategori.KEHILANGAN_DAN_PENEMUAN, kode: 'KHB' },
    { nama: 'Menemukan Barang', kelompok: KelompokKategori.KEHILANGAN_DAN_PENEMUAN, kode: 'TMB' },
    { nama: 'Kehilangan Dokumen', kelompok: KelompokKategori.KEHILANGAN_DAN_PENEMUAN, kode: 'KHD' },

    // Infrastruktur
    { nama: 'Jalan Rusak', kelompok: KelompokKategori.INFRASTRUKTUR, kode: 'JRS' },
    { nama: 'Lampu Jalan Mati', kelompok: KelompokKategori.INFRASTRUKTUR, kode: 'LJM' },
    { nama: 'Jembatan Rusak', kelompok: KelompokKategori.INFRASTRUKTUR, kode: 'JBR' },
    { nama: 'Drainase Tersumbat', kelompok: KelompokKategori.INFRASTRUKTUR, kode: 'DTS' },

    // Lingkungan
    { nama: 'Pohon Tumbang', kelompok: KelompokKategori.LINGKUNGAN, kode: 'PHT' },
    { nama: 'Sampah Menumpuk', kelompok: KelompokKategori.LINGKUNGAN, kode: 'SPM' },
    { nama: 'Banjir', kelompok: KelompokKategori.LINGKUNGAN, kode: 'BJR' },
    { nama: 'Longsor', kelompok: KelompokKategori.LINGKUNGAN, kode: 'LGS' },

    // Pelayanan Desa
    { nama: 'Keluhan Pelayanan', kelompok: KelompokKategori.PELAYANAN_DESA, kode: 'KPL' },
    { nama: 'Saran dan Masukan', kelompok: KelompokKategori.PELAYANAN_DESA, kode: 'SDM' },
  ]

  for (const kategori of kategoriData) {
    await prisma.kategoriPengaduan.upsert({
      where: { kode: kategori.kode },
      update: {},
      create: kategori,
    })
  }

  console.log('✅ Kategori pengaduan berhasil di-seed')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
