"use client"

import { useState, useEffect, useRef } from "react"
import { getProfil, updateProfil, updateFotoProfil, hapusFotoProfil } from "../services/profil.service"
import { profilSchema } from "../validations/profil.validation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { User, Mail, Phone, MapPin, CheckCircle2, AlertCircle, Loader2, Camera, X, Upload } from "lucide-react"
import { ContentCard } from "@/components/layout"

export default function ProfilForm() {
  const [formData, setFormData] = useState({ nama: "", nomorTelepon: "", alamat: "" })
  const [email, setEmail] = useState("")
  const [fotoProfil, setFotoProfil] = useState<string | null>(null)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const [uploadingPhoto, setUploadingPhoto] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const loadProfil = async () => {
    try {
      const result = await getProfil()
      if (result.success && result.user) {
        setFormData({ nama: result.user.nama, nomorTelepon: result.user.nomorTelepon || "", alamat: result.user.alamat || "" })
        setEmail(result.user.email)
        setFotoProfil(result.user.fotoProfil)
      } else if (result.error) {
        setError(result.error)
      }
    } catch {
      setError("Terjadi kesalahan saat memuat profil")
    } finally {
      setInitialLoading(false)
    }
  }

  useEffect(() => {
    loadProfil()
  }, [])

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
    } catch {
      setError("Validasi gagal. Periksa input Anda.")
    } finally {
      setLoading(false)
    }
  }

  const readFileAsBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setError("Hanya file gambar yang diizinkan")
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Ukuran file maksimal 2MB")
      return
    }

    setUploadingPhoto(true)
    setError("")
    setSuccess("")

    try {
      const base64 = await readFileAsBase64(file)
      const result = await updateFotoProfil(base64)
      if (result.error) {
        setError(result.error)
      } else {
        setFotoProfil(base64)
        setSuccess("Foto profil berhasil diperbarui")
      }
    } catch {
      setError("Terjadi kesalahan saat mengupload foto")
    } finally {
      setUploadingPhoto(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  const handleRemovePhoto = async () => {
    setError("")
    setSuccess("")
    try {
      const result = await hapusFotoProfil()
      if (result.error) {
        setError(result.error)
      } else {
        setFotoProfil(null)
        setSuccess("Foto profil berhasil dihapus")
      }
    } catch {
      setError("Terjadi kesalahan saat menghapus foto")
    }
  }

  if (initialLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="w-6 h-6 text-green-500 animate-spin mr-2" />
        <span className="text-gray-500">Memuat profil...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <ContentCard className="bg-gradient-to-r from-blue-600 to-cyan-600 border-0 overflow-hidden">
        <div className="flex items-center gap-5">
          <div className="relative flex-shrink-0">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-white/20 flex items-center justify-center">
              {fotoProfil ? (
                <img src={fotoProfil} alt="Foto Profil" className="w-full h-full object-cover" />
              ) : (
                <User className="w-10 h-10 text-white" />
              )}
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingPhoto}
              className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-50 transition-colors"
            >
              {uploadingPhoto ? (
                <Loader2 className="w-4 h-4 text-green-600 animate-spin" />
              ) : (
                <Camera className="w-4 h-4 text-green-600" />
              )}
            </button>
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold text-white truncate">{formData.nama || "—"}</h1>
            <p className="text-blue-100 flex items-center gap-2 mt-1">
              <Mail className="w-4 h-4" />
              {email}
            </p>
          </div>
        </div>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
      </ContentCard>

      <ContentCard padding="none">
        <div className="px-6 py-5 border-b border-gray-200">
          <h2 className="text-lg font-bold text-gray-900">Edit Profil</h2>
          <p className="text-sm text-gray-600 mt-1 font-medium">Perbarui informasi akun Anda</p>
        </div>

        <div className="p-6">
          {error && (
            <div className="bg-red-100 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 mb-6 font-medium">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="flex-1">{error}</span>
            </div>
          )}
          {success && (
            <div className="bg-green-100 border border-green-200 text-green-700 px-4 py-3 rounded-xl flex items-center gap-3 mb-6 font-medium">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <span className="flex-1">{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-4 p-4 bg-gray-100 rounded-xl border border-gray-200">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                {fotoProfil ? (
                  <img src={fotoProfil} alt="Foto Profil" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-8 h-8 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 text-sm">Foto Profil</h4>
                <p className="text-xs text-gray-500 mb-2">Ukuran maksimal 2MB, format JPG/PNG</p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploadingPhoto}
                    className="h-9 rounded-lg"
                  >
                    {uploadingPhoto ? (
                      <><Loader2 className="w-4 h-4 mr-1 animate-spin" />Mengupload...</>
                    ) : (
                      <><Upload className="w-4 h-4 mr-1" />Upload Foto</>
                    )}
                  </Button>
                  {fotoProfil && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={handleRemovePhoto}
                      className="h-9 rounded-lg text-red-600 hover:bg-red-50"
                    >
                      <X className="w-4 h-4 mr-1" />Hapus
                    </Button>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Email</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input type="email" value={email} disabled className="h-11 rounded-xl bg-gray-100 border-gray-200 pl-12 text-gray-500 cursor-not-allowed" />
              </div>
              <p className="text-xs text-gray-500 font-medium">Email tidak dapat diubah</p>
            </div>

            <div className="space-y-2">
              <Label>Nama Lengkap <span className="text-red-500">*</span></Label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Masukkan nama lengkap Anda"
                  value={formData.nama}
                  onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                  required
                  className="h-11 rounded-xl pl-12"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Nomor Telepon</Label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input type="tel" placeholder="08xxxxxxxxxx" value={formData.nomorTelepon} onChange={(e) => setFormData({ ...formData, nomorTelepon: e.target.value })} className="h-11 rounded-xl pl-12" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Alamat</Label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input type="text" placeholder="Alamat lengkap Anda" value={formData.alamat} onChange={(e) => setFormData({ ...formData, alamat: e.target.value })} className="h-11 rounded-xl pl-12" />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full h-11 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold shadow-lg" disabled={loading}>
              {loading ? <><Loader2 className="w-5 h-5 animate-spin mr-2" />Menyimpan...</> : "Simpan Perubahan"}
            </Button>
          </form>
        </div>
      </ContentCard>
    </div>
  )
}