"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { StatusPengaduan } from "@prisma/client"

// Dashboard Stats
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
  } catch {
    return { error: "Terjadi kesalahan saat mengambil statistik dashboard" }
  }
}

// Get All Pengaduan
export async function getAllPengaduan() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    if (session.user.role !== "ADMIN") {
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
  } catch {
    return { error: "Terjadi kesalahan saat mengambil daftar pengaduan" }
  }
}

// Get Pengaduan By ID
export async function getPengaduanByIdAdmin(id: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    if (session.user.role !== "ADMIN") {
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
  } catch {
    return { error: "Terjadi kesalahan saat mengambil pengaduan" }
  }
}

// Update Pengaduan Status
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

    if (session.user.role !== "ADMIN") {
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
  } catch {
    return { error: "Terjadi kesalahan saat mengupdate status pengaduan" }
  }
}

// Get All Darurat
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
  } catch {
    return { error: "Terjadi kesalahan saat mengambil daftar laporan darurat" }
  }
}

// Get Darurat By ID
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
  } catch {
    return { error: "Terjadi kesalahan saat mengambil laporan darurat" }
  }
}

// Get All Users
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
  } catch {
    return { error: "Terjadi kesalahan saat mengambil daftar pengguna" }
  }
}

// Delete User
export async function deleteUser(userId: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const admin = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!admin || admin.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    if (userId === session.user.id) {
      return { error: "Tidak dapat menghapus akun sendiri" }
    }

    await prisma.user.delete({ where: { id: userId } })

    return { success: true }
  } catch {
    return { error: "Terjadi kesalahan saat menghapus pengguna" }
  }
}

// Toggle Block User
export async function toggleBlockUser(userId: string, reason?: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const admin = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!admin || admin.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    if (userId === session.user.id) {
      return { error: "Tidak dapat memblokir akun sendiri" }
    }

    const target = await prisma.user.findUnique({ where: { id: userId } })
    if (!target) return { error: "Pengguna tidak ditemukan" }

    const nowBlocked = !target.isBlocked

    await prisma.user.update({
      where: { id: userId },
      data: {
        isBlocked: nowBlocked,
        blockedReason: nowBlocked ? (reason || "Diblokir oleh admin") : null,
        blockedAt: nowBlocked ? new Date() : null,
      },
    })

    return { success: true, isBlocked: nowBlocked }
  } catch {
    return { error: "Terjadi kesalahan saat mengubah status blokir" }
  }
}

// Reset User Password
export async function resetUserPassword(userId: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const admin = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!admin || admin.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const target = await prisma.user.findUnique({ where: { id: userId } })
    if (!target) return { error: "Pengguna tidak ditemukan" }

    const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789"
    let newPassword = ""
    for (let i = 0; i < 8; i++) {
      newPassword += chars.charAt(Math.floor(Math.random() * chars.length))
    }

    const bcrypt = await import("bcryptjs")
    const hashed = await bcrypt.hash(newPassword, 10)

    await prisma.user.update({
      where: { id: userId },
      data: { password: hashed },
    })

    return { success: true, newPassword }
  } catch {
    return { error: "Terjadi kesalahan saat mereset password" }
  }
}

// Export Users to CSV
export async function exportUsers() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const admin = await prisma.user.findUnique({
      where: { id: session.user.id },
    })

    if (!admin || admin.role !== "ADMIN") {
      return { error: "Forbidden" }
    }

    const users = await prisma.user.findMany({
      include: {
        _count: {
          select: { pengaduan: true, laporanDarurat: true },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    const header = ["ID", "Nama", "Email", "No. Telepon", "Alamat", "Role", "Status", "Pengaduan", "Darurat", "Bergabung"]
    const rows = users.map((u) => [
      u.id,
      u.nama,
      u.email,
      u.nomorTelepon || "",
      u.alamat || "",
      u.role,
      u.isBlocked ? "Diblokir" : "Aktif",
      String(u._count.pengaduan),
      String(u._count.laporanDarurat),
      new Date(u.createdAt).toLocaleDateString("id-ID"),
    ])

    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n")

    return { success: true, csv }
  } catch {
    return { error: "Terjadi kesalahan saat mengekspor data" }
  }
}

// Get Recent Pengaduan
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
  } catch {
    return { error: "Terjadi kesalahan saat mengambil pengaduan terbaru" }
  }
}