"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { registerUser } from "../services/auth.service"
import { registerSchema } from "../validations/auth.validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Shield, AlertCircle } from "lucide-react"
import { PageContainer, ContentCard } from "@/components/layout"

export default function RegisterForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: "", password: "", nama: "", nomorTelepon: "", alamat: "" })
  const [showPassword, setShowPassword] = useState(false)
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
      setError("Validasi gagal. Periksa input Anda.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Card */}
        <ContentCard padding="none">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-8 py-10 text-center">
            <div className="mx-auto w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4">
              <Shield className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-1">Desa Aman</h1>
            <p className="text-green-100">Sistem Pelaporan Masyarakat</p>
          </div>

          <div className="px-8 py-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Buat Akun Baru</h2>
              <p className="text-gray-500 text-sm">Daftar untuk mulai melaporkan masalah</p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 mb-6">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label>Nama Lengkap <span className="text-red-500">*</span></Label>
                <Input
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Email <span className="text-red-500">*</span></Label>
                <Input
                  type="email"
                  placeholder="contoh@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Password <span className="text-red-500">*</span></Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Minimal 6 karakter"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label>No. Telepon <span className="text-gray-500 font-normal">(opsional)</span></Label>
                  <Input
                    type="tel"
                    placeholder="08xxxxxxxxxx"
                    value={formData.nomorTelepon}
                    onChange={(e) => setFormData({ ...formData, nomorTelepon: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Alamat <span className="text-gray-500 font-normal">(opsional)</span></Label>
                  <Input
                    type="text"
                    placeholder="Alamat Anda"
                    value={formData.alamat}
                    onChange={(e) => setFormData({ ...formData, alamat: e.target.value })}
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-11 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold shadow-lg mt-2"
                disabled={loading}
              >
                {loading ? "Memproses..." : "Daftar Sekarang"}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
              Sudah punya akun?{" "}
              <Link href="/login" className="text-green-600 hover:text-green-700 font-semibold">
                Masuk
              </Link>
            </div>
          </div>
        </ContentCard>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          © 2024 Desa Aman. Sistem Pelaporan Masyarakat
        </p>
      </div>
    </div>
  )
}