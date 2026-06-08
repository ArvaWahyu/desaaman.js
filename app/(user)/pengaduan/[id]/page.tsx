import { getPengaduanById } from "@/features/pengaduan/services/pengaduan.service"
import PengaduanDetail from "@/features/pengaduan/components/PengaduanDetail"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft, AlertTriangle, FileText } from "lucide-react"
import { PageContainer, ContentCard } from "@/components/layout"

export default async function PengaduanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const result = await getPengaduanById(id)

  if (result.error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <PageContainer className="py-6 space-y-6">
          <Link href="/pengaduan">
            <Button variant="outline" className="rounded-xl hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Kembali
            </Button>
          </Link>
          <ContentCard className="flex items-start gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Error</h3>
              <p className="text-gray-600">{result.error}</p>
            </div>
          </ContentCard>
        </PageContainer>
      </div>
    )
  }

  if (!result.pengaduan) {
    return (
      <div className="min-h-screen bg-gray-50">
        <PageContainer className="py-6 space-y-6">
          <Link href="/pengaduan">
            <Button variant="outline" className="rounded-xl hover:bg-gray-100">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Kembali
            </Button>
          </Link>
          <ContentCard className="flex items-start gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Tidak Ditemukan</h3>
              <p className="text-gray-600">Pengaduan tidak ditemukan</p>
            </div>
          </ContentCard>
        </PageContainer>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PageContainer className="py-6 space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/pengaduan">
            <Button variant="outline" className="rounded-xl hover:bg-gray-100 hover:border-green-500 transition-all">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Kembali
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Detail Pengaduan</h1>
        </div>
        <PengaduanDetail pengaduan={result.pengaduan} />
      </PageContainer>
    </div>
  )
}