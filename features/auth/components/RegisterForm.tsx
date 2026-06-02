"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { registerUser } from "../services/auth.service"
import { registerSchema } from "../validations/auth.validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function RegisterForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    nama: "",
    nomorTelepon: "",
    alamat: "",
  })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const validatedData = registerSchema.parse(formData)
      const result = await registerUser(validatedData)

      if (result.error) {
        setError(result.error)
      } else {
        router.push("/login")
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError("Validasi gagal. Periksa input Anda.")
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="space-y-1 text-center pb-6">
          <div className="mx-auto w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">Daftar Akun</CardTitle>
          <CardDescription className="text-gray-600">
            Buat akun untuk menggunakan layanan Desa Aman
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                {error}
              </div>
            )}
            
            <div className="space-y-2">
              <Label htmlFor="nama" className="text-gray-700">Nama Lengkap</Label>
              <Input
                id="nama"
                type="text"
                placeholder="Masukkan nama lengkap"
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                required
                className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="contoh@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Minimal 6 karakter"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nomorTelepon" className="text-gray-700">Nomor Telepon (Opsional)</Label>
              <Input
                id="nomorTelepon"
                type="tel"
                placeholder="08xxxxxxxxxx"
                value={formData.nomorTelepon}
                onChange={(e) => setFormData({ ...formData, nomorTelepon: e.target.value })}
                className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="alamat" className="text-gray-700">Alamat (Opsional)</Label>
              <Input
                id="alamat"
                type="text"
                placeholder="Alamat lengkap"
                value={formData.alamat}
                onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl h-11 font-semibold"
              disabled={loading}
            >
              {loading ? "Memproses..." : "Daftar"}
            </Button>

            <div className="text-center text-sm text-gray-600">
              Sudah punya akun?{" "}
              <Link href="/login" className="text-green-600 hover:underline font-medium">
                Masuk
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
