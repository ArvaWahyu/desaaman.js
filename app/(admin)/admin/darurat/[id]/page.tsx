import { getDaruratByIdAdmin } from "@/features/admin/services/admin.service"
import { Button } from "@/components/ui/button"
import { ArrowLeft, AlertTriangle, User, Calendar, MapPin, FileText, Phone } from "lucide-react"
import Link from "next/link"
import { PageContainer, ContentCard } from "@/components/layout"

const statusBadge: Record<string, { label: string; className: string }> = {
  MENUNGGU: { label: "⏳ Menunggu", className: "bg-yellow-100 text-yellow-800" },
  DIPROSES: { label: "🔄 Diproses", className: "bg-blue-100 text-blue-800" },
  SELESAI: { label: "✅ Selesai", className: "bg-green-100 text-green-800" },
}

const jenisConfig: Record<string, { emoji: string; color: string }> = {
  PENCURIAN: { emoji: "🚨", color: "bg-red-100 text-red-800 border-red-200" },
  KEBAKARAN: { emoji: "🔥", color: "bg-orange-100 text-orange-800 border-orange-200" },
  KECELAKAAN: { emoji: "🚑", color: "bg-blue-100 text-blue-800 border-blue-200" },
  KEKERASAN: { emoji: "⚠️", color: "bg-purple-100 text-purple-800 border-purple-200" },
  LAINNYA: { emoji: "🆘", color: "bg-gray-100 text-gray-800 border-gray-200" },
}

export default async function AdminDaruratDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const result = await getDaruratByIdAdmin(id)

  if (result.error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <PageContainer className="py-6">
          <ContentCard className="bg-red-50 border-red-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-red-700 font-medium">{result.error}</p>
          </ContentCard>
        </PageContainer>
      </div>
    )
  }

  const darurat = result.success ? result.darurat : null

  if (!darurat) {
    return (
      <div className="min-h-screen bg-gray-50">
        <PageContainer className="py-6">
          <ContentCard className="text-center py-12">
            <AlertTriangle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Laporan darurat tidak ditemukan</p>
          </ContentCard>
        </PageContainer>
      </div>
    )
  }

  const jenis = jenisConfig[darurat.jenis] || jenisConfig.LAINNYA
  const status = statusBadge[darurat.status] || statusBadge.MENUNGGU

  return (
    <div className="min-h-screen bg-gray-50">
      <PageContainer className="py-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/admin/darurat">
              <Button variant="outline" className="h-11 rounded-xl">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Kembali
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Detail Laporan Darurat</h1>
              <p className="text-sm text-gray-600 font-mono">ID: {darurat.id.slice(0, 13)}...</p>
            </div>
          </div>
          <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium ${status.className}`}>
            {status.label}
          </span>
        </div>

        {/* Jenis Darurat Banner */}
        <ContentCard className={`${jenis.color} border-2`}>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{jenis.emoji}</span>
            <div>
              <p className="text-xs font-bold text-gray-600 uppercase tracking-wide">Jenis Darurat</p>
              <p className="text-2xl font-bold text-gray-900">{darurat.jenis.replace("_", " ")}</p>
            </div>
          </div>
        </ContentCard>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Column - Detail Info */}
          <div className="space-y-6">
            {/* Informasi Laporan Card */}
            <ContentCard>
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-green-600" />
                Informasi Laporan
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Waktu Laporan</p>
                    <p className="text-gray-900 font-semibold">
                      {new Date(darurat.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                    <p className="text-sm text-gray-600 font-medium">
                      {new Date(darurat.createdAt).toLocaleTimeString("id-ID", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })} WIB
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Deskripsi</p>
                    <p className="text-gray-900 whitespace-pre-wrap leading-relaxed font-medium">
                      {darurat.deskripsi || "Tidak ada deskripsi"}
                    </p>
                  </div>
                </div>
              </div>
            </ContentCard>

            {/* Informasi Pelapor Card */}
            <ContentCard>
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-green-600" />
                Informasi Pelapor
              </h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-xl">
                  {darurat.user.nama.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-gray-900 font-bold">{darurat.user.nama}</p>
                  <p className="text-sm text-gray-600 font-medium">{darurat.user.email}</p>
                  {darurat.user.nomorTelepon && (
                    <div className="flex items-center gap-2 mt-1">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <p className="text-sm text-gray-700 font-medium">{darurat.user.nomorTelepon}</p>
                    </div>
                  )}
                </div>
              </div>
            </ContentCard>
          </div>

          {/* Right Column - Map */}
          <ContentCard>
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-500" />
              Lokasi GPS
            </h2>

            <div className="bg-gray-100 rounded-xl p-4 mb-4 border-2 border-gray-200">
              <p className="text-xs font-bold text-gray-600 uppercase tracking-wide mb-2">Koordinat</p>
              <div className="space-y-1">
                <p className="text-sm font-mono text-gray-900 font-semibold">
                  <span className="text-gray-600">Lat:</span> {darurat.latitude.toFixed(6)}
                </p>
                <p className="text-sm font-mono text-gray-900 font-semibold">
                  <span className="text-gray-600">Lng:</span> {darurat.longitude.toFixed(6)}
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl h-64 flex items-center justify-center border-2 border-dashed border-gray-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-blue-50/50"></div>
              <div className="text-center relative z-10">
                <MapPin className="w-16 h-16 text-red-500 mx-auto mb-3 drop-shadow-lg animate-pulse" />
                <p className="text-gray-700 font-semibold mb-1">Lokasi Darurat</p>
                <p className="text-xs text-gray-500 mb-4">Peta interaktif akan ditampilkan di sini</p>
                <a
                  href={`https://www.openstreetmap.org/?mlat=${darurat.latitude}&mlon=${darurat.longitude}&zoom=17`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-lg"
                >
                  <MapPin className="w-4 h-4" />
                  Buka di OpenStreetMap
                </a>
              </div>
            </div>
          </ContentCard>
        </div>
      </PageContainer>
    </div>
  )
}