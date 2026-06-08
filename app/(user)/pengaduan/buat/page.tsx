import PengaduanForm from "@/features/pengaduan/components/PengaduanForm"
import { FileEdit } from "lucide-react"
import { PageContainer, ContentCard } from "@/components/layout"

export default function BuatPengaduanPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageContainer className="py-6 space-y-6">
        {/* Header */}
        <ContentCard className="bg-gradient-to-r from-green-600 to-emerald-600 border-0">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <FileEdit className="w-9 h-9 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">📝 Buat Pengaduan Baru</h1>
              <p className="text-green-100 text-sm">Laporkan masalah atau keluhan Anda</p>
            </div>
          </div>
        </ContentCard>

        {/* Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ContentCard className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-xl font-bold text-green-600">1</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Pilih Kategori</h3>
            <p className="text-sm text-gray-500">Pilih kategori yang sesuai dengan masalah Anda</p>
          </ContentCard>
          <ContentCard className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-xl font-bold text-blue-600">2</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Isi Detail</h3>
            <p className="text-sm text-gray-500">Jelaskan masalah dengan lengkap dan jelas</p>
          </ContentCard>
          <ContentCard className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-xl font-bold text-purple-600">3</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Kirim</h3>
            <p className="text-sm text-gray-500">Laporan akan segera diproses oleh admin</p>
          </ContentCard>
        </div>

        {/* Form */}
        <PengaduanForm />
      </PageContainer>
    </div>
  )
}