"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { kirimLaporanDarurat } from "../services/darurat.service"
import { daruratSchema } from "../validations/darurat.validation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, MapPin, CheckCircle2 } from "lucide-react"

const jenisDarurat = [
  { value: "PENCURIAN", label: "Pencurian" },
  { value: "KEBAKARAN", label: "Kebakaran" },
  { value: "KECELAKAAN", label: "Kecelakaan" },
  { value: "KEKERASAN", label: "Kekerasan" },
  { value: "LAINNYA", label: "Darurat Lainnya" },
]

export default function DaruratForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    jenis: "",
    deskripsi: "",
  })
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadingLocation, setLoadingLocation] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const getLocation = () => {
    setLoadingLocation(true)
    setError("")

    if (!navigator.geolocation) {
      setError("Browser tidak mendukung geolocation")
      setLoadingLocation(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
        setLoadingLocation(false)
      },
      (error) => {
        setError("Gagal mendapatkan lokasi. Pastikan GPS aktif.")
        setLoadingLocation(false)
      }
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (!location) {
      setError("Mohon ambil lokasi terlebih dahulu")
      setLoading(false)
      return
    }

    try {
      const validatedData = daruratSchema.parse({
        jenis: formData.jenis,
        deskripsi: formData.deskripsi,
        latitude: location.lat,
        longitude: location.lng,
      })

      const result = await kirimLaporanDarurat(validatedData)

      if (result.error) {
        setError(result.error)
      } else {
        setSuccess(true)
        setTimeout(() => {
          router.push("/beranda")
        }, 2000)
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

  if (success) {
    return (
      <Card className="w-full max-w-2xl mx-auto shadow-lg">
        <CardContent className="pt-6">
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-green-600 mb-2">Laporan Terkirim!</h2>
            <p className="text-gray-600">Laporan darurat Anda telah dikirim. Mengalihkan ke beranda...</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Warning Banner */}
      <Card className="bg-red-50 border-red-200 shadow-lg">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-8 h-8 text-red-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-red-900 text-lg mb-2">Peringatan Penting</h3>
              <p className="text-red-700 text-sm">
                Gunakan tombol darurat hanya untuk situasi yang benar-benar mendesak dan membutuhkan respon segera. Penyalahgunaan dapat mengakibatkan sanksi.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader className="pb-6">
          <CardTitle className="text-2xl font-bold text-gray-900">Tombol Darurat</CardTitle>
          <CardDescription className="text-gray-600">
            Kirim laporan darurat dengan lokasi GPS Anda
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
              <Label htmlFor="jenis" className="text-gray-700">Jenis Darurat</Label>
              <Select
                value={formData.jenis}
                onValueChange={(value) => setFormData({ ...formData, jenis: value })}
                required
              >
                <SelectTrigger className="rounded-xl bg-white text-gray-900 border border-gray-300 focus:ring-2 focus:ring-green-500">
                  <SelectValue placeholder="Pilih jenis darurat" />
                </SelectTrigger>
                <SelectContent className="bg-white text-gray-900 border border-gray-200 shadow-md rounded-md z-50">
                  {jenisDarurat.map((item) => (
                    <SelectItem key={item.value} value={item.value} className="text-gray-900 hover:bg-green-50 cursor-pointer">
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-700">Lokasi GPS</Label>
              <Button
                type="button"
                onClick={getLocation}
                disabled={loadingLocation}
                className="w-full rounded-xl h-11 font-semibold"
                variant="outline"
              >
                <MapPin className="w-4 h-4 mr-2" />
                {loadingLocation ? "Mendapatkan Lokasi..." : "Ambil Lokasi GPS"}
              </Button>
              {location && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Lokasi terdeteksi: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="deskripsi" className="text-gray-700">Deskripsi (Opsional)</Label>
              <Textarea
                id="deskripsi"
                placeholder="Jelaskan detail kejadian darurat"
                value={formData.deskripsi}
                onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                rows={3}
                className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl h-14 font-bold text-lg shadow-lg"
              disabled={loading || !location}
            >
              <AlertTriangle className="w-5 h-5 mr-2" />
              {loading ? "Mengirim..." : "KIRIM LAPORAN DARURAT"}
            </Button>

            <p className="text-xs text-center text-gray-500">
              Pastikan lokasi GPS aktif sebelum mengirim laporan
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
