import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusPengaduan } from "@prisma/client"
import { Clock, MapPin, FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"

interface PengaduanDetailProps {
  pengaduan: {
    id: string
    nomorTiket: string
    judul: string
    deskripsi: string
    lokasi: string | null
    fotoUrl: string | null
    status: StatusPengaduan
    createdAt: Date
    updatedAt: Date
    kategori: {
      nama: string
      kelompok: string
    }
    statusHistory: Array<{
      statusBaru: StatusPengaduan
      statusSebelumnya: StatusPengaduan | null
      catatan: string | null
      createdAt: Date
    }>
  }
}

const statusConfig: Record<string, { label: string; variant: string; icon: any }> = {
  MENUNGGU: { label: "Menunggu", variant: "warning", icon: Clock },
  DIPROSES: { label: "Diproses", variant: "default", icon: Loader2 },
  SELESAI: { label: "Selesai", variant: "success", icon: CheckCircle2 },
}

export default function PengaduanDetail({ pengaduan }: PengaduanDetailProps) {
  const config = statusConfig[pengaduan.status]
  const StatusIcon = config.icon

  return (
    <div className="space-y-6">
      {/* Main Info Card */}
      <Card className="shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600 font-medium">{pengaduan.nomorTiket}</span>
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">{pengaduan.judul}</CardTitle>
              <p className="text-gray-600 mt-1 font-medium">{pengaduan.kategori.nama}</p>
            </div>
            <Badge variant="outline" className="rounded-xl px-4 py-2">
              <div className="flex items-center gap-2">
                <StatusIcon className="w-4 h-4" />
                <span className="font-semibold">{config.label}</span>
              </div>
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Deskripsi
            </h3>
            <p className="text-gray-700 bg-gray-100 p-4 rounded-xl font-medium">{pengaduan.deskripsi}</p>
          </div>

          {pengaduan.lokasi && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Lokasi
              </h3>
              <p className="text-gray-700 bg-gray-100 p-4 rounded-xl font-medium">{pengaduan.lokasi}</p>
            </div>
          )}

          {pengaduan.fotoUrl && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Foto Bukti
              </h3>
              <img
                src={pengaduan.fotoUrl}
                alt="Foto bukti"
                className="w-full max-w-md rounded-xl border shadow-sm"
              />
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600 pt-4 border-t font-medium">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Dibuat: {new Date(pengaduan.createdAt).toLocaleString("id-ID")}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Diperbarui: {new Date(pengaduan.updatedAt).toLocaleString("id-ID")}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timeline Card */}
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-green-600" />
            Riwayat Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-0">
            {pengaduan.statusHistory.map((history, index) => {
              const historyConfig = statusConfig[history.statusBaru]
              const HistoryIcon = historyConfig.icon
              return (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      history.statusBaru === 'SELESAI' ? 'bg-green-100' :
                      history.statusBaru === 'DIPROSES' ? 'bg-blue-100' :
                      'bg-yellow-100'
                    }`}>
                      <HistoryIcon className={`w-5 h-5 ${
                        history.statusBaru === 'SELESAI' ? 'text-green-600' :
                        history.statusBaru === 'DIPROSES' ? 'text-blue-600' :
                        'text-yellow-600'
                      }`} />
                    </div>
                    {index < pengaduan.statusHistory.length - 1 && (
                      <div className="w-0.5 h-16 bg-gray-200" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="outline" className="rounded-xl">
                        {historyConfig.label}
                      </Badge>
                      <span className="text-sm text-gray-600 font-medium">
                        {new Date(history.createdAt).toLocaleString("id-ID")}
                      </span>
                    </div>
                    {history.catatan && (
                      <p className="text-sm text-gray-700 bg-gray-100 p-3 rounded-xl font-medium">{history.catatan}</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
