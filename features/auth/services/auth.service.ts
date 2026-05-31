"use server"

import { prisma } from "@/lib/prisma"
import * as bcrypt from "bcryptjs"
import { RegisterInput, LoginInput } from "../validations/auth.validation"
import { signIn } from "@/lib/auth"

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
  } catch (error) {
    console.error("Register error:", error)
    return { error: "Terjadi kesalahan saat mendaftar" }
  }
}

export async function loginUser(data: LoginInput) {
  try {
    const result = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    })

    if (result?.error) {
      return { error: "Email atau password salah" }
    }

    return { success: true }
  } catch (error) {
    console.error("Login error:", error)
    return { error: "Terjadi kesalahan saat masuk" }
  }
}
