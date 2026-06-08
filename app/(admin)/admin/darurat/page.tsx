import { getAllDarurat } from "@/features/admin/services/admin.service"
import Link from "next/link"
import { AlertTriangle, ArrowRight, MapPin } from "lucide-react"
import { PageContainer, PageHeader, ContentCard } from "@/components/layout"

const statusStyle: Record<string, string> = {
  MENUNGGU: "bg-amber-100 text-amber-800",
  DIPROSES: "bg-blue-100 text-blue-800",
  SELESAI: "bg-green-100 text-green-800",
}
const statusLabel: Record<string, string> = { MENUNGGU: "Menunggu", DIPROSES: "Diproses", SELESAI: "Selesai" }

const jenisStyle: Record<string, string> = {
  PENCURIAN: "bg-red-100 text-red-800",
  KEBAKARAN: "bg-orange-100 text-orange-800",
  KECELAKAAN: "bg-blue-100 text-blue-800",
  KEKERASAN: "bg-purple-100 text-purple-800",
  LAINNYA: "bg-gray-100 text-gray-800",
}
const jenisIcon: Record<string, string> = {
  PENCURIAN: "🔓",
  KEBAKARAN: "🔥",
  KECELAKAAN: "🚑",
  KEKERASAN: "⚠️",
  LAINNYA: "🆘",
}

export default async function AdminDaruratPage() {
  const result = await getAllDarurat()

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

  const darurat = result.darurat ?? []

  return (
    <div className="min-h-screen bg-slate-100">
      <PageContainer className="py-6 space-y-6">
        <PageHeader
          title="Laporan Darurat"
          description="Kelola semua laporan darurat warga"
          action={
            <span className="text-sm font-medium text-gray-700 bg-white border border-gray-200 px-4 py-2 rounded-xl">
              {darurat.length} laporan
            </span>
          }
        />

        {/* List */}
        <ContentCard padding="none">
          {darurat.length === 0 ? (
            <div className="py-16 text-center">
              <AlertTriangle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Belum ada laporan darurat</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {darurat.map((d: any) => (
                <Link key={d.id} href={`/admin/darurat/${d.id}`}>
                  <div className="group flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer">
                    {/* Jenis Icon */}
                    <div className="w-12 h-12 bg-gray-100 border-2 border-gray-200 rounded-xl flex items-center justify-center flex-shrink-0 text-xl">
                      {jenisIcon[d.jenis] || "🆘"}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${jenisStyle[d.jenis]}`}>
                          {d.jenis}
                        </span>
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusStyle[d.status]}`}>
                          {statusLabel[d.status]}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{d.user.nama}</p>
                      <div className="flex items-center gap-1 text-sm text-gray-600 mt-0.5">
                        <MapPin className="w-4 h-4" />
                        {d.latitude.toFixed(4)}, {d.longitude.toFixed(4)}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-sm text-gray-600 hidden sm:block">
                        {new Date(d.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-red-600 transition-colors" />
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