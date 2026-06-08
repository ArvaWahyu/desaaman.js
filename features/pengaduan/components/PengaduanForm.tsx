"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { buatPengaduan, getKategoriPengaduan } from "../services/pengaduan.service"
import { buatPengaduanSchema } from "../validations/pengaduan.validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, Paperclip, X, ChevronLeft } from "lucide-react"
import { ContentCard } from "@/components/layout"
import dynamic from "next/dynamic"

const SwipeToConfirm = dynamic(() => import("@/features/darurat/components/SwipeToConfirm"), { ssr: false })

export default function PengaduanForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({ kategoriId: "", judul: "", deskripsi: "", lokasi: "" })
  const [kategori, setKategori] = useState<any[]>([])
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [loadingKategori, setLoadingKategori] = useState(true)

  useEffect(() => { loadKategori() }, [])

  const loadKategori = async () => {
    try {
      const result = await getKategoriPengaduan()
      if (result.success && result.kategori) setKategori(result.kategori)
      else if (result.error) setError(result.error)
    } catch {
      setError("Terjadi kesalahan saat memuat kategori")
    } finally {
      setLoadingKategori(false)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || [])
    if (selectedFiles.length > 5) { setError("Maksimal 5 file bukti"); return }
    setFiles(selectedFiles)
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const validatedData = buatPengaduanSchema.parse(formData)
      const result = await buatPengaduan(validatedData)
      if (result.error) setError(result.error)
      else router.push(`/pengaduan/${result.pengaduan?.id}`)
    } catch (err) {
      setError("Validasi gagal. Periksa input Anda.")
    } finally {
      setLoading(false)
    }
  }

  const kelompokKategori = kategori.reduce((acc: any, k: any) => {
    if (!acc[k.kelompok]) acc[k.kelompok] = []
    acc[k.kelompok].push(k)
    return acc
  }, {})

  const kelompokLabels: Record<string, string> = {
    KEAMANAN: "🔒 Keamanan",
    KEHILANGAN_DAN_PENEMUAN: "🔍 Kehilangan & Penemuan",
    INFRASTRUKTUR: "🏗️ Infrastruktur",
    LINGKUNGAN: "🌿 Lingkungan",
    PELAYANAN_DESA: "🏢 Pelayanan Desa",
  }

  return (
    <div className="space-y-6">
      {/* Back */}
      <Link href="/pengaduan" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 group">
        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Kembali ke Pengaduan
      </Link>

      <ContentCard padding="none">
        <div className="px-6 py-5 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Buat Laporan Pengaduan</h1>
          <p className="text-sm text-gray-600 mt-1 font-medium">Laporkan masalah atau kejadian di lingkungan Anda</p>
        </div>

        <div className="p-6">
          {error && (
            <div className="bg-red-100 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 mb-6 font-medium">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label>Kategori <span className="text-red-500">*</span></Label>
              <Select value={formData.kategoriId} onValueChange={(value) => setFormData({ ...formData, kategoriId: value })} required>
                <SelectTrigger className="h-11 rounded-xl border-gray-300 bg-white shadow-sm">
                  <SelectValue placeholder={loadingKategori ? "Memuat kategori..." : "Pilih kategori laporan"} />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {Object.entries(kelompokKategori).map(([kelompok, items]: [string, any]) => (
                    <div key={kelompok}>
                      <div className="px-3 py-2 text-xs font-bold text-gray-500 uppercase tracking-wide">
                        {kelompokLabels[kelompok] || kelompok}
                      </div>
                      {items.map((k: any) => (
                        <SelectItem key={k.id} value={k.id} className="pl-5">{k.nama}</SelectItem>
                      ))}
                    </div>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Judul Laporan <span className="text-red-500">*</span></Label>
              <Input
                type="text"
                placeholder="Contoh: Jalan berlubang di depan Masjid Al-Falah"
                value={formData.judul}
                onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Deskripsi <span className="text-red-500">*</span></Label>
              <Textarea
                placeholder="Jelaskan detail kejadian, kapan terjadi, dan dampaknya..."
                value={formData.deskripsi}
                onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                required
                rows={5}
              />
              <p className="text-xs text-gray-500 font-medium">Minimal 10 karakter</p>
            </div>

            <div className="space-y-2">
              <Label>Lokasi <span className="text-gray-500 font-normal">(opsional)</span></Label>
              <Input
                type="text"
                placeholder="Contoh: Jl. Merdeka No. 12, RT 03/RW 05"
                value={formData.lokasi}
                onChange={(e) => setFormData({ ...formData, lokasi: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Foto Bukti <span className="text-gray-500 font-normal">(opsional, maks 5)</span></Label>
              <label className="flex items-center gap-3 h-11 px-4 rounded-xl border-2 border-dashed border-gray-300 bg-white hover:border-green-400 hover:bg-green-50 cursor-pointer transition-colors shadow-sm">
                <Paperclip className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-600 font-medium">
                  {files.length > 0 ? `${files.length} file dipilih` : "Klik untuk pilih foto"}
                </span>
                <input type="file" accept="image/*" multiple onChange={handleFileChange} className="hidden" />
              </label>
              {files.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {files.map((f, i) => (
                    <span key={i} className="flex items-center gap-2 text-sm bg-green-100 text-green-700 border border-green-200 px-3 py-1.5 rounded-full font-medium">
                      {f.name.length > 20 ? f.name.slice(0, 20) + "..." : f.name}
                      <button type="button" onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-4 pt-4">
              <SwipeToConfirm
                onConfirm={handleSubmit}
                disabled={!formData.kategoriId || !formData.judul || !formData.deskripsi || loading}
                loading={loading}
                variant="green"
                label="Geser untuk kirim pengaduan"
                loadingLabel="Mengirim pengaduan..."
                confirmedLabel="Pengaduan Terkirim!"
              />
              {(!formData.kategoriId || !formData.judul || !formData.deskripsi) && (
                <p className="text-xs text-center text-gray-500 font-medium">
                  {!formData.kategoriId ? "⬆ Pilih kategori terlebih dahulu"
                    : !formData.judul ? "⬆ Isi judul laporan"
                    : "⬆ Isi deskripsi laporan"}
                </p>
              )}
              <Link href="/pengaduan">
                <Button type="button" variant="outline" className="w-full h-11">
                  Batal
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </ContentCard>
    </div>
  )
}