import { getAdminDashboardStats, getRecentPengaduan } from "@/features/admin/services/admin.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"
import { LayoutDashboard, Users, FileText, AlertTriangle, Clock, CheckCircle, Activity } from "lucide-react"

export default async function AdminDashboardPage() {
  const statsResult = await getAdminDashboardStats()
  const recentResult = await getRecentPengaduan(10)

  if (statsResult.error) {
    return <div className="text-red-600">{statsResult.error}</div>
  }

  const stats = statsResult.stats || {
    totalUsers: 0,
    totalPengaduan: 0,
    pengaduanMenunggu: 0,
    pengaduanDiproses: 0,
    pengaduanSelesai: 0,
    totalDarurat: 0,
  }
  const recentPengaduan = recentResult.success ? recentResult.pengaduan : []

  const statCards = [
    {
      title: "Total Pengguna",
      value: stats.totalUsers,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Total Pengaduan",
      value: stats.totalPengaduan,
      icon: FileText,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Menunggu",
      value: stats.pengaduanMenunggu,
      icon: Clock,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      title: "Diproses",
      value: stats.pengaduanDiproses,
      icon: Activity,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Selesai",
      value: stats.pengaduanSelesai,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Total Darurat",
      value: stats.totalDarurat,
      icon: AlertTriangle,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "MENUNGGU":
        return <Badge className="bg-yellow-50 text-yellow-700 border-yellow-200">Menunggu</Badge>
      case "DIPROSES":
        return <Badge className="bg-blue-50 text-blue-700 border-blue-200">Diproses</Badge>
      case "SELESAI":
        return <Badge className="bg-green-50 text-green-700 border-green-200">Selesai</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Ringkasan statistik dan aktivitas sistem</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {statCards.map((card) => (
          <Card key={card.title} className="shadow-lg border-gray-200">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">{card.title}</CardTitle>
              <div className={`${card.bgColor} p-2 rounded-lg`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{card.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Pengaduan */}
      <Card className="shadow-lg border-gray-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-900">Laporan Terbaru</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nomor Tiket</TableHead>
                <TableHead>Judul</TableHead>
                <TableHead>Pelapor</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentPengaduan.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                    Belum ada laporan
                  </TableCell>
                </TableRow>
              ) : (
                recentPengaduan.map((pengaduan: any) => (
                  <TableRow key={pengaduan.id} className="cursor-pointer hover:bg-gray-50">
                    <TableCell className="font-medium">
                      <Link href={`/admin/pengaduan/${pengaduan.id}`} className="text-green-600 hover:underline">
                        {pengaduan.nomorTiket}
                      </Link>
                    </TableCell>
                    <TableCell>{pengaduan.judul}</TableCell>
                    <TableCell>{pengaduan.user.nama}</TableCell>
                    <TableCell>
                      {new Date(pengaduan.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell>{getStatusBadge(pengaduan.status)}</TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
