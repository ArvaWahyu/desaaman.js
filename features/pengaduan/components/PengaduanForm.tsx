"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { buatPengaduan, getKategoriPengaduan } from "../services/pengaduan.service"
import { buatPengaduanSchema } from "../validations/pengaduan.validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function PengaduanForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    kategoriId: "",
    judul: "",
    deskripsi: "",
    lokasi: "",
  })
  const [kategori, setKategori] = useState<any[]>([])
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [loadingKategori, setLoadingKategori] = useState(true)

  useEffect(() => {
    loadKategori()
  }, [])

  const loadKategori = async () => {
    try {
      const result = await getKategoriPengaduan()
      if (result.success && result.kategori) {
        setKategori(result.kategori)
      } else if (result.error) {
        setError(result.error)
      }
    } catch (err) {
      setError("Terjadi kesalahan saat memuat kategori")
    } finally {
      setLoadingKategori(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    if (selectedFiles.length > 5) {
      setError("Maksimal 5 file bukti")
      return
    }
    setFiles(selectedFiles)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const validatedData = buatPengaduanSchema.parse(formData)
      const result = await buatPengaduan(validatedData)

      if (result.error) {
        setError(result.error)
      } else {
        router.push(`/pengaduan/${result.pengaduan.id}`)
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

  const kelompokKategori = kategori.reduce((acc: any, k: any) => {
    if (!acc[k.kelompok]) {
      acc[k.kelompok] = []
    }
    acc[k.kelompok].push(k)
    return acc
  }, {})

  const kelompokLabels: Record<string, string> = {
    KEAMANAN: "Keamanan",
    KEHILANGAN_DAN_PENEMUAN: "Kehilangan dan Penemuan",
    INFRASTRUKTUR: "Infrastruktur",
    LINGKUNGAN: "Lingkungan",
    PELAYANAN_DESA: "Pelayanan Desa",
  }

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader className="pb-6">
        <CardTitle className="text-2xl font-bold text-gray-900">Buat Pengaduan</CardTitle>
        <CardDescription className="text-gray-600">
          Laporkan masalah atau kejadian di lingkungan Anda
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
            <Label htmlFor="kategori" className="text-gray-700">Kategori</Label>
            <Select
              value={formData.kategoriId}
              onValueChange={(value) => setFormData({ ...formData, kategoriId: value })}
              required
            >
              <SelectTrigger className="rounded-xl bg-white text-gray-900 border border-gray-300 focus:ring-2 focus:ring-green-500">
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent className="bg-white text-gray-900 border border-gray-200 shadow-md rounded-md z-50">
                {Object.entries(kelompokKategori).map(([kelompok, items]: [string, any]) => (
                  <div key={kelompok}>
                    <div className="px-2 py-1.5 text-sm font-semibold text-gray-500">
                      {kelompokLabels[kelompok] || kelompok}
                    </div>
                    {items.map((k: any) => (
                      <SelectItem key={k.id} value={k.id} className="text-gray-900 hover:bg-green-50 cursor-pointer">
                        {k.nama}
                      </SelectItem>
                    ))}
                  </div>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="judul" className="text-gray-700">Judul Laporan</Label>
            <Input
              id="judul"
              type="text"
              placeholder="Masukkan judul laporan"
              value={formData.judul}
              onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
              required
              className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="deskripsi" className="text-gray-700">Deskripsi</Label>
            <Textarea
              id="deskripsi"
              placeholder="Jelaskan detail pengaduan Anda"
              value={formData.deskripsi}
              onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
              required
              rows={4}
              className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lokasi" className="text-gray-700">Lokasi (Opsional)</Label>
            <Input
              id="lokasi"
              type="text"
              placeholder="Lokasi kejadian"
              value={formData.lokasi}
              onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
              className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="foto" className="text-gray-700">Foto Bukti (Opsional, Maks 5)</Label>
            <Input
              id="foto"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="rounded-xl bg-white text-gray-900 file:text-gray-700 focus:ring-2 focus:ring-green-500"
            />
            {files.length > 0 && (
              <div className="text-sm text-gray-600">
                {files.length} file dipilih: {files.map(f => f.name).join(", ")}
              </div>
            )}
            <p className="text-xs text-gray-500">Format: JPG, PNG. Maksimal 5 file.</p>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl h-11 font-semibold"
            disabled={loading}
          >
            {loading ? "Memproses..." : "Kirim Pengaduan"}
          </Button>

          <div className="text-center text-sm">
            <a href="/pengaduan" className="text-green-600 hover:underline font-medium">
              Batal
            </a>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
