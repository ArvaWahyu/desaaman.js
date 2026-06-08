"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { ProfilInput } from "../validations/profil.validation"

export async function getProfil() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        email: true,
        nama: true,
        nomorTelepon: true,
        alamat: true,
        fotoProfil: true,
        createdAt: true,
      }
    })

    if (!user) {
      return { error: "User tidak ditemukan" }
    }

    return { success: true, user }
  } catch {
    return { error: "Terjadi kesalahan saat mengambil profil" }
  }
}

export async function updateProfil(data: ProfilInput) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        nama: data.nama,
        nomorTelepon: data.nomorTelepon,
        alamat: data.alamat,
      }
    })

    return { success: true, user }
  } catch {
    return { error: "Terjadi kesalahan saat mengupdate profil" }
  }
}

export async function updateFotoProfil(fotoUrl: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: { fotoProfil: fotoUrl }
    })

    return { success: true, user }
  } catch {
    return { error: "Terjadi kesalahan saat mengupdate foto profil" }
  }
}

export async function hapusFotoProfil() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Unauthorized" }
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: { fotoProfil: null }
    })

    return { success: true, user }
  } catch {
    return { error: "Terjadi kesalahan saat menghapus foto profil" }
  }
}