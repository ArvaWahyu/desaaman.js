import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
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
      return NextResponse.json({ error: "User tidak ditemukan" }, { status: 404 })
    }

    return NextResponse.json({ success: true, user })
  } catch {
    return NextResponse.json({ error: "Terjadi kesalahan saat mengambil profil" }, { status: 500 })
  }
}