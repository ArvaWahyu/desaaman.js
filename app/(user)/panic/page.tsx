import DaruratForm from "@/features/darurat/components/DaruratForm"
import { AlertTriangle } from "lucide-react"
import { PageContainer, ContentCard } from "@/components/layout"

export default function DaruratPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageContainer className="py-6 space-y-6">
        {/* Alert Header */}
        <ContentCard className="bg-gradient-to-r from-red-600 to-orange-600 border-0">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-9 h-9 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">🚨 Laporan Darurat</h1>
              <p className="text-red-100 text-sm">Kirim laporan darurat dengan lokasi GPS secara real-time</p>
            </div>
          </div>
        </ContentCard>

        {/* Warning Info */}
        <ContentCard className="flex items-start gap-4 border-l-4 border-l-yellow-500">
          <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">⚠️</span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">Penting!</h3>
            <p className="text-sm text-gray-600">
              Fitur ini hanya untuk situasi darurat. Laporan akan dikirim langsung ke petugas dengan koordinat lokasi Anda.
              Pastikan lokasi GPS Anda aktif untuk hasil yang akurat.
            </p>
          </div>
        </ContentCard>

        {/* Form */}
        <DaruratForm />
      </PageContainer>
    </div>
  )
}