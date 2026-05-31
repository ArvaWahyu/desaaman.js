import DashboardStats from "@/features/beranda/components/DashboardStats"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import PengaduanList from "@/features/pengaduan/components/PengaduanList"
import { AlertTriangle, Shield, Clock, CheckCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function BerandaPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Selamat Datang di Desa Aman</h1>
        <p className="text-green-50">Sistem Pelaporan Masyarakat Desa</p>
      </div>

      {/* Panic Button - Prominent */}
      <Link href="/panic">
        <Card className="bg-red-600 border-red-700 hover:bg-red-700 transition-colors cursor-pointer shadow-xl">
          <CardContent className="p-8 text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center animate-pulse">
                <AlertTriangle className="w-12 h-12 text-red-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">PANIC BUTTON</h2>
                <p className="text-red-100">Tekan untuk laporan darurat segera</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* Dashboard Stats */}
      <DashboardStats />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link href="/pengaduan/buat">
          <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-green-600">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Buat Pengaduan</h3>
                  <p className="text-sm text-gray-500">Laporkan masalah desa</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link href="/riwayat">
          <Card className="hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-blue-600">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Lihat Riwayat</h3>
                  <p className="text-sm text-gray-500">Status laporan Anda</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Recent Complaints */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Pengaduan Terbaru</h2>
          <Link href="/pengaduan">
            <Button variant="outline" className="rounded-xl">Lihat Semua</Button>
          </Link>
        </div>
        <PengaduanList />
      </div>
    </div>
  )
}
