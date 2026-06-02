"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { BuatPengaduanInput } from "../validations/pengaduan.validation"
import { StatusPengaduan } from "@prisma/client"

export async function getDaftarPengaduan() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const pengaduan = await prisma.pengaduan.findMany({
      where: { userId: session.user.id },
      include: {
        kategori: true,
      },
      orderBy: { createdAt: "desc" },
    })

    return { success: true, pengaduan }
  } catch (error) {
    console.error("Get daftar pengaduan error:", error)
    return { error: "Terjadi kesalahan saat mengambil daftar pengaduan" }
  }
}

export async function getPengaduanById(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const pengaduan = await prisma.pengaduan.findFirst({
      where: {
        id,
        userId: session.user.id,
      },
      include: {
        kategori: true,
        statusHistory: {
          orderBy: { createdAt: "desc" },
        },
      },
    })

    if (!pengaduan) {
      return { error: "Pengaduan tidak ditemukan" }
    }

    return { success: true, pengaduan }
  } catch (error) {
    console.error("Get pengaduan by id error:", error)
    return { error: "Terjadi kesalahan saat mengambil pengaduan" }
  }
}

export async function getKategoriPengaduan() {
  try {
    const kategori = await prisma.kategoriPengaduan.findMany({
      orderBy: [
        { kelompok: "asc" },
        { nama: "asc" },
      ],
    })

    return { success: true, kategori }
  } catch (error) {
    console.error("Get kategori pengaduan error:", error)
    return { error: "Terjadi kesalahan saat mengambil kategori" }
  }
}

export async function buatPengaduan(data: BuatPengaduanInput) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    console.log("kategoriId dari frontend:", data.kategoriId)

    const kategori = await prisma.kategoriPengaduan.findUnique({
      where: { id: data.kategoriId },
    })

    console.log("hasil lookup kategori:", kategori)

    if (!kategori) {
      return { error: "Kategori tidak valid atau tidak ditemukan" }
    }

    const year = new Date().getFullYear()
    const count = await prisma.pengaduan.count({
      where: {
        kategori: { kode: kategori.kode },
        createdAt: {
          gte: new Date(`${year}-01-01`),
          lt: new Date(`${year + 1}-01-01`),
        },
      },
    })

    const nomorTiket = `${kategori.kode}-${year}-${String(count + 1).padStart(4, "0")}`

    const pengaduan = await prisma.pengaduan.create({
      data: {
        nomorTiket,
        userId: session.user.id,
        kategoriId: data.kategoriId,
        judul: data.judul,
        deskripsi: data.deskripsi,
        lokasi: data.lokasi,
        status: StatusPengaduan.MENUNGGU,
      },
      include: {
        kategori: true,
      },
    })

    await prisma.statusPengaduanHistory.create({
      data: {
        pengaduanId: pengaduan.id,
        statusBaru: StatusPengaduan.MENUNGGU,
        catatan: "Pengaduan dibuat",
        changedBy: session.user.id,
      },
    })

    return { success: true, pengaduan }
  } catch (error) {
    console.error("Buat pengaduan error:", error)
    return { error: "Terjadi kesalahan saat membuat pengaduan" }
  }
}

export async function getStatistikPengaduan() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const total = await prisma.pengaduan.count({
      where: { userId: session.user.id },
    })

    const menunggu = await prisma.pengaduan.count({
      where: {
        userId: session.user.id,
        status: StatusPengaduan.MENUNGGU,
      },
    })

    const diproses = await prisma.pengaduan.count({
      where: {
        userId: session.user.id,
        status: StatusPengaduan.DIPROSES,
      },
    })

    const selesai = await prisma.pengaduan.count({
      where: {
        userId: session.user.id,
        status: StatusPengaduan.SELESAI,
      },
    })

    return {
      success: true,
      statistik: { total, menunggu, diproses, selesai },
    }
  } catch (error) {
    console.error("Get statistik pengaduan error:", error)
    return { error: "Terjadi kesalahan saat mengambil statistik" }
  }
}
