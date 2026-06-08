import PengaduanTable from "@/features/pengaduan/components/PengaduanTable"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Plus, Lightbulb } from "lucide-react"
import { PageContainer, ContentCard, PageHeader } from "@/components/layout"

export default function PengaduanPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageContainer className="py-6 space-y-6">
        <PageHeader
          title="Daftar Pengaduan"
          description="Kelola semua laporan pengaduan Anda"
          action={
            <Link href="/pengaduan/buat">
              <Button className="h-11 bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-lg">
                <Plus className="w-5 h-5 mr-2" />
                Buat Pengaduan
              </Button>
            </Link>
          }
        />

        {/* Info Banner */}
        <ContentCard className="flex items-start gap-4">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Lightbulb className="w-6 h-6 text-green-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">Tips Pengaduan Efektif</h3>
            <p className="text-sm text-gray-600">
              Berikan informasi lengkap dan jelas. Sertakan foto jika memungkinkan untuk mempercepat proses penanganan.
            </p>
          </div>
        </ContentCard>

        {/* Table */}
        <PengaduanTable />
      </PageContainer>
    </div>
  )
}