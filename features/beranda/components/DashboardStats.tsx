import { getStatistikPengaduan } from "@/features/pengaduan/services/pengaduan.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default async function DashboardStats() {
  const result = await getStatistikPengaduan()

  if (result.error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
        {result.error}
      </div>
    )
  }

  const statistik = result.statistik || { total: 0, menunggu: 0, diproses: 0, selesai: 0 }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <Card className="shadow-lg border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700">Total Pengaduan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gray-900">{statistik.total}</div>
          <p className="text-xs text-gray-500 mt-1">Semua pengaduan Anda</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700">Menunggu</CardTitle>
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Menunggu</Badge>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gray-900">{statistik.menunggu}</div>
          <p className="text-xs text-gray-500 mt-1">Menunggu diproses</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700">Diproses</CardTitle>
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Diproses</Badge>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gray-900">{statistik.diproses}</div>
          <p className="text-xs text-gray-500 mt-1">Sedang diproses</p>
        </CardContent>
      </Card>

      <Card className="shadow-lg border-gray-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700">Selesai</CardTitle>
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Selesai</Badge>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-gray-900">{statistik.selesai}</div>
          <p className="text-xs text-gray-500 mt-1">Sudah selesai</p>
        </CardContent>
      </Card>
    </div>
  )
}
