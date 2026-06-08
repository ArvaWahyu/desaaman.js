"use server"

import { prisma } from "@/lib/prisma"
import * as bcrypt from "bcryptjs"
import { RegisterInput } from "../validations/auth.validation"

export async function registerUser(data: RegisterInput) {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email }
    })

    if (existingUser) {
      return { error: "Email sudah terdaftar" }
    }

    const hashedPassword = await bcrypt.hash(data.password, 10)

    const user = await prisma.user.create({
      data: {
        email: data.email,
        password: hashedPassword,
        nama: data.nama,
        nomorTelepon: data.nomorTelepon,
        alamat: data.alamat,
      }
    })

    return { success: true, user }
  } catch {
    return { error: "Terjadi kesalahan saat mendaftar" }
  }
}