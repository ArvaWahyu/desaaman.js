"use client"

import { useState, useEffect } from "react"
import { getProfil, updateProfil } from "../services/profil.service"
import { profilSchema } from "../validations/profil.validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function ProfilForm() {
  const [formData, setFormData] = useState({
    nama: "",
    nomorTelepon: "",
    alamat: "",
  })
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)

  useEffect(() => {
    loadProfil()
  }, [])

  const loadProfil = async () => {
    try {
      const result = await getProfil()
      if (result.success && result.user) {
        setFormData({
          nama: result.user.nama,
          nomorTelepon: result.user.nomorTelepon || "",
          alamat: result.user.alamat || "",
        })
        setEmail(result.user.email)
      } else if (result.error) {
        setError(result.error)
      }
    } catch (err) {
      setError("Terjadi kesalahan saat memuat profil")
    } finally {
      setInitialLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading(true)

    try {
      const validatedData = profilSchema.parse(formData)
      const result = await updateProfil(validatedData)

      if (result.error) {
        setError(result.error)
      } else {
        setSuccess("Profil berhasil diperbarui")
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

  if (initialLoading) {
    return <div className="text-center py-8">Memuat profil...</div>
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader className="pb-6">
        <CardTitle className="text-2xl font-bold text-gray-900">Profil Saya</CardTitle>
        <CardDescription className="text-gray-600">
          Kelola informasi profil Anda
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}
          
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl">
              {success}
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              disabled
              className="bg-gray-100 rounded-xl text-gray-900"
            />
            <p className="text-xs text-gray-500">Email tidak dapat diubah</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="nama" className="text-gray-700">Nama Lengkap</Label>
            <Input
              id="nama"
              type="text"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              required
              className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="nomorTelepon" className="text-gray-700">Nomor Telepon</Label>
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
            <Label htmlFor="alamat" className="text-gray-700">Alamat</Label>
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
            {loading ? "Memproses..." : "Simpan Perubahan"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
