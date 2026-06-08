import { getAllPengaduan } from "@/features/admin/services/admin.service"
import Link from "next/link"
import { FileText, ArrowRight, Clock } from "lucide-react"
import { PageContainer, PageHeader, ContentCard } from "@/components/layout"

const statusStyle: Record<string, string> = {
  MENUNGGU: "bg-amber-100 text-amber-800",
  DIPROSES: "bg-blue-100 text-blue-800",
  SELESAI: "bg-green-100 text-green-800",
}
const statusLabel: Record<string, string> = { MENUNGGU: "Menunggu", DIPROSES: "Diproses", SELESAI: "Selesai" }

export default async function AdminPengaduanPage() {
  const result = await getAllPengaduan()

  if (result.error) {
    return (
      <div className="min-h-screen bg-slate-100">
        <PageContainer className="py-6">
          <ContentCard className="bg-red-50 border-red-200">
            <p className="text-red-700 font-medium">{result.error}</p>
          </ContentCard>
        </PageContainer>
      </div>
    )
  }

  const pengaduan = result.pengaduan ?? []

  return (
    <div className="min-h-screen bg-slate-100">
      <PageContainer className="py-6 space-y-6">
        <PageHeader
          title="Pengaduan"
          description="Kelola semua laporan pengaduan warga"
          action={
            <span className="text-sm font-medium text-gray-700 bg-white border border-gray-200 px-4 py-2 rounded-xl">
              {pengaduan.length} laporan
            </span>
          }
        />

        {/* List */}
        <ContentCard padding="none">
          {/* Table Header - Desktop */}
          <div className="hidden md:grid grid-cols-[1fr_2fr_1.5fr_1fr_1fr_auto] gap-4 px-6 py-3 border-b-2 border-gray-200 bg-gray-50">
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Tiket</span>
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Judul</span>
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Pelapor</span>
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Kategori</span>
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Status</span>
            <span className="text-xs font-bold text-gray-700 uppercase tracking-wide">Aksi</span>
          </div>

          {pengaduan.length === 0 ? (
            <div className="py-16 text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Belum ada pengaduan</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {pengaduan.map((p: any) => (
                <Link key={p.id} href={`/admin/pengaduan/${p.id}`}>
                  <div className="group px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    {/* Mobile Layout */}
                    <div className="md:hidden">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-900 truncate">{p.judul}</p>
                          <p className="text-sm text-gray-600 mt-0.5">{p.nomorTiket} · {p.user.nama}</p>
                        </div>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full flex-shrink-0 ${statusStyle[p.status]}`}>
                          {statusLabel[p.status]}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{p.kategori.nama}</span>
                        <span className="text-sm text-gray-500 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {new Date(p.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                        </span>
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden md:grid grid-cols-[1fr_2fr_1.5fr_1fr_1fr_auto] gap-4 items-center">
                      <span className="text-xs font-mono font-medium text-gray-700">{p.nomorTiket}</span>
                      <span className="text-sm font-semibold text-gray-900 truncate">{p.judul}</span>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{p.user.nama}</p>
                        <p className="text-xs text-gray-500 truncate">{p.user.email}</p>
                      </div>
                      <span className="text-sm font-medium text-gray-700 truncate">{p.kategori.nama}</span>
                      <span className={`text-xs font-semibold px-3 py-1.5 rounded-full w-fit ${statusStyle[p.status]}`}>
                        {statusLabel[p.status]}
                      </span>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors justify-self-end" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </ContentCard>
      </PageContainer>
    </div>
  )
}