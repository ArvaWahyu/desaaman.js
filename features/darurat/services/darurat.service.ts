"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { DaruratInput } from "../validations/darurat.validation"
import { JenisDarurat, StatusPengaduan } from "@prisma/client"

export async function kirimLaporanDarurat(data: DaruratInput) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    console.log("jenis darurat dari frontend:", data.jenis)
    console.log("latitude:", data.latitude)
    console.log("longitude:", data.longitude)

    const laporan = await prisma.laporanDarurat.create({
      data: {
        userId: session.user.id,
        jenis: data.jenis as JenisDarurat,
        latitude: data.latitude,
        longitude: data.longitude,
        deskripsi: data.deskripsi,
        status: StatusPengaduan.MENUNGGU,
      },
    })

    console.log("laporan darurat berhasil dibuat:", laporan)

    return { success: true, laporan }
  } catch (error) {
    console.error("Kirim laporan darurat error:", error)
    return { error: "Terjadi kesalahan saat mengirim laporan darurat" }
  }
}

export async function getDaftarLaporanDarurat() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const laporan = await prisma.laporanDarurat.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    })

    return { success: true, laporan }
  } catch (error) {
    console.error("Get daftar laporan darurat error:", error)
    return { error: "Terjadi kesalahan saat mengambil daftar laporan" }
  }
}
