import { getDaruratByIdAdmin } from "@/features/admin/services/admin.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, AlertTriangle, User, Calendar, MapPin, FileText } from "lucide-react"
import Link from "next/link"

export default async function AdminDaruratDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const result = await getDaruratByIdAdmin(params.id)

  if (result.error) {
    return <div className="text-red-600">{result.error}</div>
  }

  const darurat = result.success ? result.darurat : null

  if (!darurat) {
    return <div className="text-gray-600">Laporan darurat tidak ditemukan</div>
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "MENUNGGU":
        return <Badge className="bg-yellow-50 text-yellow-700 border-yellow-200">Menunggu</Badge>
      case "DIPROSES":
        return <Badge className="bg-blue-50 text-blue-700 border-blue-200">Diproses</Badge>
      case "SELESAI":
        return <Badge className="bg-green-50 text-green-700 border-green-200">Selesai</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getJenisBadge = (jenis: string) => {
    switch (jenis) {
      case "PENCURIAN":
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Pencurian</Badge>
      case "KEBAKARAN":
        return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Kebakaran</Badge>
      case "KECELAKAAN":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Kecelakaan</Badge>
      case "KEKERASAN":
        return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Kekerasan</Badge>
      case "LAINNYA":
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">Lainnya</Badge>
      default:
        return <Badge>{jenis}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/darurat">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Detail Laporan Darurat</h1>
          <p className="text-gray-600 mt-1">ID: {darurat.id.slice(0, 8)}...</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Informasi Darurat */}
        <Card className="shadow-lg border-gray-200">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">Informasi Laporan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Jenis Darurat</p>
                {getJenisBadge(darurat.jenis)}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Pelapor</p>
                <p className="text-gray-900">{darurat.user.nama}</p>
                <p className="text-sm text-gray-500">{darurat.user.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Tanggal</p>
                <p className="text-gray-900">
                  {new Date(darurat.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Deskripsi</p>
                <p className="text-gray-900 whitespace-pre-wrap">
                  {darurat.deskripsi || "Tidak ada deskripsi"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Status</p>
                {getStatusBadge(darurat.status)}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lokasi GPS */}
        <Card className="shadow-lg border-gray-200">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">Lokasi GPS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-red-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Koordinat</p>
                <p className="text-gray-900 font-mono">
                  Latitude: {darurat.latitude.toFixed(6)}
                </p>
                <p className="text-gray-900 font-mono">
                  Longitude: {darurat.longitude.toFixed(6)}
                </p>
              </div>
            </div>

            <div className="bg-gray-100 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Peta Lokasi</p>
              <div className="bg-white rounded-lg h-64 flex items-center justify-center border border-gray-300">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    Peta akan ditampilkan di sini
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Integrasi Leaflet & OpenStreetMap
                  </p>
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${darurat.latitude}&mlon=${darurat.longitude}&zoom=15`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-green-600 hover:underline text-sm"
                  >
                    Buka di OpenStreetMap
                  </a>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
