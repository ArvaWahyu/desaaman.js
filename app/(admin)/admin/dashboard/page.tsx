import { getAdminDashboardStats, getRecentPengaduan } from "@/features/admin/services/admin.service"
import Link from "next/link"
import { Users, FileText, AlertTriangle, Clock, CheckCircle2, Activity, ArrowRight, TrendingUp } from "lucide-react"
import { PageContainer, PageHeader, ContentCard } from "@/components/layout"

const statusStyle: Record<string, string> = {
  MENUNGGU: "bg-amber-100 text-amber-800",
  DIPROSES: "bg-blue-100 text-blue-800",
  SELESAI: "bg-green-100 text-green-800",
}
const statusLabel: Record<string, string> = { MENUNGGU: "Menunggu", DIPROSES: "Diproses", SELESAI: "Selesai" }

export default async function AdminDashboardPage() {
  const statsResult = await getAdminDashboardStats()
  const recentResult = await getRecentPengaduan(8)

  if (statsResult.error) {
    return (
      <div className="min-h-screen bg-slate-50">
        <PageContainer className="py-6">
          <ContentCard className="bg-red-50 border-red-200">
            <p className="text-red-700 font-medium">{statsResult.error}</p>
          </ContentCard>
        </PageContainer>
      </div>
    )
  }

  const stats = statsResult.stats!
  const recentPengaduan = recentResult.success ? recentResult.pengaduan : []

  const statCards = [
    { title: "Total Pengguna", value: stats.totalUsers, icon: Users, bg: "bg-violet-100", border: "border-violet-200", iconColor: "text-violet-600", textColor: "text-violet-700" },
    { title: "Total Pengaduan", value: stats.totalPengaduan, icon: FileText, bg: "bg-blue-100", border: "border-blue-200", iconColor: "text-blue-600", textColor: "text-blue-700" },
    { title: "Menunggu", value: stats.pengaduanMenunggu, icon: Clock, bg: "bg-amber-100", border: "border-amber-200", iconColor: "text-amber-600", textColor: "text-amber-700" },
    { title: "Diproses", value: stats.pengaduanDiproses, icon: Activity, bg: "bg-indigo-100", border: "border-indigo-200", iconColor: "text-indigo-600", textColor: "text-indigo-700" },
    { title: "Selesai", value: stats.pengaduanSelesai, icon: CheckCircle2, bg: "bg-green-100", border: "border-green-200", iconColor: "text-green-600", textColor: "text-green-700" },
    { title: "Laporan Darurat", value: stats.totalDarurat, icon: AlertTriangle, bg: "bg-red-100", border: "border-red-200", iconColor: "text-red-600", textColor: "text-red-700" },
  ]

  return (
    <div className="min-h-screen bg-slate-100">
      <PageContainer className="py-6 space-y-6">
        <PageHeader
          title="Dashboard"
          description="Ringkasan statistik dan aktivitas sistem"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((card) => {
            const Icon = card.icon
            return (
              <div key={card.title} className={`${card.bg} ${card.border} border-2 rounded-2xl p-6`}>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-semibold text-gray-800">{card.title}</p>
                  <Icon className={`w-6 h-6 ${card.iconColor}`} />
                </div>
                <p className={`text-4xl font-bold ${card.textColor}`}>{card.value}</p>
              </div>
            )
          })}
        </div>

        {/* Recent Table */}
        <ContentCard padding="none">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-gray-500" />
              <h2 className="text-base font-semibold text-gray-900">Pengaduan Terbaru</h2>
            </div>
            <Link href="/admin/pengaduan" className="flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700">
              Lihat Semua <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {recentPengaduan.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">Belum ada pengaduan</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {recentPengaduan.map((p: any) => (
                <Link key={p.id} href={`/admin/pengaduan/${p.id}`}>
                  <div className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusStyle[p.status]}`}>
                          {statusLabel[p.status]}
                        </span>
                        <span className="text-xs font-mono text-gray-600 font-medium">{p.nomorTiket}</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 truncate">{p.judul}</p>
                      <p className="text-sm text-gray-700 font-medium mt-0.5">{p.user.nama}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-sm text-gray-700 font-medium hidden sm:block">
                        {new Date(p.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                      </span>
                      <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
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