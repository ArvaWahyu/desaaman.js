"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { kirimLaporanDarurat } from "../services/darurat.service"
import { daruratSchema } from "../validations/darurat.validation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertTriangle, MapPin, CheckCircle2, Loader2, AlertCircle, Navigation, Edit3, Map } from "lucide-react"
import { ContentCard } from "@/components/layout"
import dynamic from "next/dynamic"

const MapPicker = dynamic(() => import("./MapPicker"), { ssr: false })
const SwipeToConfirm = dynamic(() => import("./SwipeToConfirm"), { ssr: false })

const jenisDarurat = [
  { value: "PENCURIAN", label: "🔓 Pencurian" },
  { value: "KEBAKARAN", label: "🔥 Kebakaran" },
  { value: "KECELAKAAN", label: "🚑 Kecelakaan" },
  { value: "KEKERASAN", label: "⚠️ Kekerasan" },
  { value: "LAINNYA", label: "🆘 Darurat Lainnya" },
]

export default function DaruratForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({ jenis: "", deskripsi: "" })
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [manualMode, setManualMode] = useState(false)
  const [manualLat, setManualLat] = useState("")
  const [manualLng, setManualLng] = useState("")
  const [loading, setLoading] = useState(false)
  const [loadingLocation, setLoadingLocation] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [showMapPicker, setShowMapPicker] = useState(false)

  const getLocation = () => {
    setLoadingLocation(true)
    setError("")
    if (!navigator.geolocation) {
      setError("Browser tidak mendukung geolocation")
      setLoadingLocation(false)
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setManualLat(pos.coords.latitude.toFixed(6))
        setManualLng(pos.coords.longitude.toFixed(6))
        setLoadingLocation(false)
      },
      () => { setError("Gagal mendapatkan lokasi. Pastikan GPS aktif atau gunakan mode manual."); setLoadingLocation(false) }
    )
  }

  const handleManualEdit = () => {
    setManualMode(true)
    if (location) {
      setManualLat(location.lat.toFixed(6))
      setManualLng(location.lng.toFixed(6))
    }
  }

  const handleSaveManualLocation = () => {
    const lat = parseFloat(manualLat)
    const lng = parseFloat(manualLng)

    if (isNaN(lat) || isNaN(lng)) {
      setError("Koordinat tidak valid. Masukkan angka yang benar.")
      return
    }

    if (lat < -90 || lat > 90) {
      setError("Latitude harus antara -90 dan 90")
      return
    }

    if (lng < -180 || lng > 180) {
      setError("Longitude harus antara -180 dan 180")
      return
    }

    setLocation({ lat, lng })
    setManualMode(false)
    setError("")
  }

  const handleOpenMapPicker = () => {
    const lat = location?.lat || -6.2088
    const lng = location?.lng || 106.8456
    setManualLat(lat.toFixed(6))
    setManualLng(lng.toFixed(6))
    setShowMapPicker(true)
  }

  const handleMapLocationSelect = (lat: number, lng: number) => {
    setLocation({ lat, lng })
    setManualLat(lat.toFixed(6))
    setManualLng(lng.toFixed(6))
    setError("")
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    setError("")
    setLoading(true)
    if (!location) { setError("Mohon ambil lokasi GPS terlebih dahulu"); setLoading(false); return }
    try {
      const validatedData = daruratSchema.parse({ jenis: formData.jenis, deskripsi: formData.deskripsi, latitude: location.lat, longitude: location.lng })
      const result = await kirimLaporanDarurat(validatedData)
      if (result.error) setError(result.error)
      else { setSuccess(true); setTimeout(() => router.push("/beranda"), 3000) }
    } catch { setError("Validasi gagal. Periksa input Anda.") }
    finally { setLoading(false) }
  }

  if (success) {
    return (
      <div className="max-w-2xl mx-auto">
        <ContentCard className="text-center py-12">
          <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-green-700 mb-2">Laporan Terkirim!</h2>
          <p className="text-gray-600 text-sm font-medium">Laporan darurat Anda telah dikirim ke petugas.</p>
          <p className="text-gray-500 text-xs mt-4 font-medium">Mengalihkan ke beranda dalam 3 detik...</p>
        </ContentCard>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      {/* Map Picker Modal */}
      {showMapPicker && (
        <MapPicker
          initialLat={location?.lat || -6.2088}
          initialLng={location?.lng || 106.8456}
          onLocationSelect={handleMapLocationSelect}
          onClose={() => setShowMapPicker(false)}
        />
      )}

      {/* Warning */}
      <ContentCard className="flex items-start gap-4 border-l-4 border-l-red-500">
        <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
          <AlertTriangle className="w-6 h-6 text-red-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 mb-1">Hanya untuk Situasi Darurat</h3>
          <p className="text-sm text-gray-600">
            Gunakan fitur ini hanya untuk situasi mendesak yang membutuhkan respon segera.
          </p>
        </div>
      </ContentCard>

      {/* Form */}
      <ContentCard padding="none">
        <div className="px-6 py-5 border-b border-gray-200 bg-red-50">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Laporan Darurat
          </h1>
          <p className="text-sm text-gray-600 mt-1 font-medium">Isi form berikut dan tentukan lokasi Anda</p>
        </div>

        <div className="p-6">
          {error && (
            <div className="bg-red-100 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-center gap-3 mb-6 font-medium">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="flex-1">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label>Jenis Darurat <span className="text-red-500">*</span></Label>
              <Select value={formData.jenis} onValueChange={(v) => setFormData({ ...formData, jenis: v })} required>
                <SelectTrigger className="h-11 rounded-xl border-gray-300 bg-white shadow-sm">
                  <SelectValue placeholder="Pilih jenis darurat" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {jenisDarurat.map((item) => (
                    <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Lokasi GPS <span className="text-red-500">*</span></Label>

              {/* GPS Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  type="button"
                  onClick={getLocation}
                  disabled={loadingLocation}
                  variant="outline"
                  className="flex-1 h-11 rounded-xl justify-center gap-2"
                >
                  {loadingLocation ? <Loader2 className="w-5 h-5 animate-spin" /> : <Navigation className="w-5 h-5" />}
                  <span>{loadingLocation ? "Mendeteksi..." : "GPS Otomatis"}</span>
                </Button>

                <Button
                  type="button"
                  onClick={handleOpenMapPicker}
                  variant="outline"
                  className="flex-1 h-11 rounded-xl border-blue-200 text-blue-600 hover:bg-blue-50 justify-center gap-2"
                >
                  <Map className="w-5 h-5" />
                  <span>Pilih di Peta</span>
                </Button>
              </div>

              {/* Location Display */}
              {location && !manualMode && (
                <>
                  <div className="bg-green-100 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <MapPin className="w-5 h-5 text-green-600 flex-shrink-0" />
                        <div className="flex-1">
                          <a
                            href={`https://www.google.com/maps?q=${location.lat},${location.lng}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-mono text-green-700 hover:text-green-900 hover:underline"
                          >
                            {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                          </a>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-green-600 font-medium">✓ Lokasi Terdeteksi</span>
                            <span className="text-xs text-gray-500">•</span>
                            <a
                              href={`https://www.google.com/maps?q=${location.lat},${location.lng}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
                            >
                              <Map className="w-3 h-3" />
                              Lihat di Peta
                            </a>
                          </div>
                        </div>
                      </div>
                      <Button
                        type="button"
                        onClick={handleManualEdit}
                        size="sm"
                        variant="ghost"
                        className="h-9 px-3 text-green-600 hover:bg-green-100"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  {/* Map Preview */}
                  <div className="bg-white border-2 border-green-200 rounded-xl overflow-hidden shadow-md">
                    <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-white">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm font-semibold">Preview Lokasi</span>
                      </div>
                      <span className="text-xs text-green-200 flex items-center gap-1 font-medium">
                        <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                        Live
                      </span>
                    </div>
                    <div className="bg-gray-100">
                      <iframe
                        width="100%"
                        height="250"
                        frameBorder="0"
                        style={{ border: 0 }}
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${location.lat},${location.lng}&zoom=15`}
                        allowFullScreen
                        loading="lazy"
                        title="Google Maps Location Preview"
                      />
                    </div>
                    <div className="bg-gray-100 px-4 py-3 border-t border-gray-200">
                      <div className="flex items-center justify-between text-xs gap-2">
                        <span className="text-gray-600 flex items-center gap-1.5">
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#4285F4"/>
                            <circle cx="12" cy="9" r="2.5" fill="white"/>
                          </svg>
                          <span>Google Maps</span>
                        </span>
                        <a
                          href={`https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 hover:underline font-medium flex items-center gap-1"
                        >
                          Buka di Google Maps
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Manual Input Mode */}
              {manualMode && (
                <div className="bg-blue-100 border border-blue-200 rounded-xl p-4 space-y-4">
                  <div className="flex items-center gap-2">
                    <Edit3 className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-semibold text-blue-900">Edit Manual Koordinat</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-xs text-blue-700 mb-1">Latitude (-90 s/d 90)</Label>
                      <Input
                        type="number"
                        step="0.000001"
                        value={manualLat}
                        onChange={(e) => setManualLat(e.target.value)}
                        placeholder="-6.200000"
                        className="h-11 rounded-xl border-blue-300 bg-white font-mono shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-blue-700 mb-1">Longitude (-180 s/d 180)</Label>
                      <Input
                        type="number"
                        step="0.000001"
                        value={manualLng}
                        onChange={(e) => setManualLng(e.target.value)}
                        placeholder="106.816666"
                        className="h-11 rounded-xl border-blue-300 bg-white font-mono shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      type="button"
                      onClick={handleSaveManualLocation}
                      size="sm"
                      className="flex-1 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-1.5" />
                      Simpan
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setManualMode(false)}
                      size="sm"
                      variant="outline"
                      className="flex-1 h-10 rounded-xl"
                    >
                      Batal
                    </Button>
                  </div>
                </div>
              )}

              {/* Helper Info */}
              <div className="bg-gray-100 border border-gray-200 rounded-xl p-4 text-sm text-gray-700">
                <p className="font-medium mb-2">💡 Tips Lokasi:</p>
                <ul className="space-y-1 ml-4 list-disc">
                  <li>Gunakan <strong>GPS Otomatis</strong> untuk lokasi saat ini</li>
                  <li>Klik <strong>Pilih di Peta</strong> untuk melihat peta dan pilih lokasi</li>
                  <li>Klik icon <strong>✏️ Edit</strong> untuk input koordinat manual</li>
                </ul>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Deskripsi <span className="text-gray-500 font-normal">(opsional)</span></Label>
              <Textarea
                placeholder="Jelaskan detail situasi darurat..."
                value={formData.deskripsi}
                onChange={(e) => setFormData({ ...formData, deskripsi: e.target.value })}
                rows={4}
              />
            </div>

            {/* Swipe to confirm */}
            <SwipeToConfirm
              onConfirm={handleSubmit}
              disabled={!location || !formData.jenis}
              loading={loading}
            />

            {(!location || !formData.jenis) && (
              <p className="text-xs text-center text-gray-500 font-medium">
                {!formData.jenis ? "⬆ Pilih jenis darurat terlebih dahulu" : "⬆ Tentukan lokasi GPS terlebih dahulu"}
              </p>
            )}
          </form>
        </div>
      </ContentCard>
    </div>
  )
}