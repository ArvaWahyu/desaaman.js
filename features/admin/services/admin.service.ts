"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { StatusPengaduan } from "@prisma/client"

export async function getAdminDashboardStats() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || user.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const totalUsers = await prisma.user.count()
    const totalPengaduan = await prisma.pengaduan.count()
    const pengaduanMenunggu = await prisma.pengaduan.count({
      where: { status: StatusPengaduan.MENUNGGU },
    })
    const pengaduanDiproses = await prisma.pengaduan.count({
      where: { status: StatusPengaduan.DIPROSES },
    })
    const pengaduanSelesai = await prisma.pengaduan.count({
      where: { status: StatusPengaduan.SELESAI },
    })
    const totalDarurat = await prisma.laporanDarurat.count()

    return {
      success: true,
      stats: {
        totalUsers,
        totalPengaduan,
        pengaduanMenunggu,
        pengaduanDiproses,
        pengaduanSelesai,
        totalDarurat,
      },
    }
  } catch (error) {
    console.error("Get admin dashboard stats error:", error)
    return { error: "Terjadi kesalahan saat mengambil statistik dashboard" }
  }
}

export async function getAllPengaduan() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || user.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const pengaduan = await prisma.pengaduan.findMany({
      include: {
        user: true,
        kategori: true,
      },
      orderBy: { createdAt: "desc" },
    })

    return { success: true, pengaduan }
  } catch (error) {
    console.error("Get all pengaduan error:", error)
    return { error: "Terjadi kesalahan saat mengambil daftar pengaduan" }
  }
}

export async function getPengaduanByIdAdmin(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || user.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const pengaduan = await prisma.pengaduan.findUnique({
      where: { id },
      include: {
        user: true,
        kategori: true,
        statusHistory: {
          include: {
            pengaduan: false,
          },
          orderBy: { createdAt: "desc" },
        },
      },
    })

    if (!pengaduan) {
      return { error: "Pengaduan tidak ditemukan" }
    }

    return { success: true, pengaduan }
  } catch (error) {
    console.error("Get pengaduan by id admin error:", error)
    return { error: "Terjadi kesalahan saat mengambil pengaduan" }
  }
}

export async function updatePengaduanStatus(
  id: string,
  statusBaru: StatusPengaduan,
  catatan: string
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || user.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const pengaduan = await prisma.pengaduan.findUnique({
      where: { id },
    })

    if (!pengaduan) {
      return { error: "Pengaduan tidak ditemukan" }
    }

    const statusSebelumnya = pengaduan.status

    await prisma.pengaduan.update({
      where: { id },
      data: { status: statusBaru },
    })

    await prisma.statusPengaduanHistory.create({
      data: {
        pengaduanId: id,
        statusSebelumnya,
        statusBaru,
        catatan,
        changedBy: session.user.id,
      },
    })

    return { success: true }
  } catch (error) {
    console.error("Update pengaduan status error:", error)
    return { error: "Terjadi kesalahan saat mengupdate status pengaduan" }
  }
}

export async function getAllDarurat() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || user.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const darurat = await prisma.laporanDarurat.findMany({
      include: {
        user: true,
      },
      orderBy: { createdAt: "desc" },
    })

    return { success: true, darurat }
  } catch (error) {
    console.error("Get all darurat error:", error)
    return { error: "Terjadi kesalahan saat mengambil daftar laporan darurat" }
  }
}

export async function getDaruratByIdAdmin(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || user.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const darurat = await prisma.laporanDarurat.findUnique({
      where: { id },
      include: {
        user: true,
      },
    })

    if (!darurat) {
      return { error: "Laporan darurat tidak ditemukan" }
    }

    return { success: true, darurat }
  } catch (error) {
    console.error("Get darurat by id admin error:", error)
    return { error: "Terjadi kesalahan saat mengambil laporan darurat" }
  }
}

export async function getAllUsers() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || user.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const users = await prisma.user.findMany({
      include: {
        _count: {
          select: {
            pengaduan: true,
            laporanDarurat: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return { success: true, users }
  } catch (error) {
    console.error("Get all users error:", error)
    return { error: "Terjadi kesalahan saat mengambil daftar pengguna" }
  }
}

export async function getRecentPengaduan(limit: number = 10) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!user || user.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const pengaduan = await prisma.pengaduan.findMany({
      include: {
        user: true,
        kategori: true,
      },
      orderBy: { createdAt: "desc" },
      take: limit,
    })

    return { success: true, pengaduan }
  } catch (error) {
    console.error("Get recent pengaduan error:", error)
    return { error: "Terjadi kesalahan saat mengambil pengaduan terbaru" }
  }
}
