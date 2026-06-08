import RiwayatList from "@/features/riwayat/components/RiwayatList"
import { History, Clock, CheckCircle, AlertCircle } from "lucide-react"
import { PageContainer, ContentCard } from "@/components/layout"

export default function RiwayatPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageContainer className="py-6 space-y-6">
        {/* Header */}
        <ContentCard className="bg-gradient-to-r from-purple-600 to-indigo-600 border-0">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <History className="w-9 h-9 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">📜 Riwayat Laporan</h1>
              <p className="text-purple-100 text-sm">Semua riwayat pengaduan dan laporan darurat Anda</p>
            </div>
          </div>
        </ContentCard>

        {/* Status Legend */}
        <ContentCard>
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-gray-600" />
            Status Laporan
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-yellow-100 rounded-xl border-2 border-yellow-200">
              <Clock className="w-5 h-5 text-yellow-600 flex-shrink-0" />
              <div>
                <span className="font-semibold text-yellow-800 text-sm">Menunggu</span>
                <p className="text-xs text-yellow-700 font-medium">Belum diproses</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-blue-100 rounded-xl border-2 border-blue-200">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div>
                <span className="font-semibold text-blue-800 text-sm">Diproses</span>
                <p className="text-xs text-blue-700 font-medium">Sedang ditangani</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-green-100 rounded-xl border-2 border-green-200">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <div>
                <span className="font-semibold text-green-800 text-sm">Selesai</span>
                <p className="text-xs text-green-700 font-medium">Sudah ditangani</p>
              </div>
            </div>
          </div>
        </ContentCard>

        {/* Unified List */}
        <RiwayatList />
      </PageContainer>
    </div>
  )
}