import { getAllUsers } from "@/features/admin/services/admin.service"
import UserManagementClient from "@/features/admin/components/UserManagementClient"
import { Users, FileText, AlertTriangle, Shield, Info } from "lucide-react"
import { PageContainer, PageHeader, ContentCard } from "@/components/layout"

export default async function AdminPenggunaPage() {
  const result = await getAllUsers()

  if (result.error) {
    return (
      <div className="min-h-screen bg-slate-100">
        <PageContainer className="py-6">
          <ContentCard className="bg-red-50 border-red-200 flex items-center gap-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-red-700 font-semibold">{result.error}</p>
          </ContentCard>
        </PageContainer>
      </div>
    )
  }

  const users = result.success ? result.users ?? [] : []

  const totalPengaduan = users.reduce((sum: number, user: any) => sum + user._count.pengaduan, 0)
  const totalDarurat = users.reduce((sum: number, user: any) => sum + user._count.laporanDarurat, 0)
  const totalAdmins = users.filter((user: any) => user.role === "ADMIN").length
  const totalBlocked = users.filter((user: any) => user.isBlocked).length

  const statCards = [
    { title: "Total Pengguna", value: users.length, icon: Users, gradient: "from-blue-500 to-blue-600" },
    { title: "Admin", value: totalAdmins, icon: Shield, gradient: "from-purple-500 to-purple-600" },
    { title: "Total Pengaduan", value: totalPengaduan, icon: FileText, gradient: "from-green-500 to-green-600" },
    { title: "Diblokir", value: totalBlocked, icon: AlertTriangle, gradient: "from-red-500 to-orange-500" },
  ]

  return (
    <div className="min-h-screen bg-slate-100">
      <PageContainer className="py-6 space-y-6">
        <PageHeader
          title="Manajemen Pengguna"
          description="Kelola semua akun pengguna dan lihat statistik aktivitas"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.title}
                className={`bg-gradient-to-br ${card.gradient} rounded-2xl p-6 text-white shadow-lg`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium opacity-90 mb-1">{card.title}</p>
                    <p className="text-4xl font-bold">{card.value}</p>
                  </div>
                  <Icon className="w-10 h-10 opacity-80" />
                </div>
              </div>
            )
          })}
        </div>

        {/* Client Component with Actions */}
        <UserManagementClient initialUsers={users as any} />

        {/* Info Footer */}
        <ContentCard className="flex items-start gap-4 border-l-4 border-l-blue-500">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Info className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-gray-900 mb-1">Panduan Manajemen Pengguna</p>
            <p className="text-sm text-gray-600">
              Gunakan tombol blokir untuk blokir/buka blokir, reset password, dan hapus untuk manajemen akun.
              Akun Admin tidak dapat dikelola melalui panel ini.
            </p>
          </div>
        </ContentCard>
      </PageContainer>
    </div>
  )
}