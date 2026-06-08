import DashboardStats from "@/features/beranda/components/DashboardStats"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import PengaduanList from "@/features/pengaduan/components/PengaduanList"
import { AlertTriangle, Plus, History, ArrowRight, Home } from "lucide-react"
import { auth } from "@/lib/auth"
import { PageContainer, ContentCard, Section } from "@/components/layout"

export default async function BerandaPage() {
  const session = await auth()
  const nama = session?.user?.name || session?.user?.email || "Pengguna"

  return (
    <div className="min-h-screen bg-gray-50">
      <PageContainer className="py-6 space-y-6">
        {/* Welcome Banner */}
        <div className="flex items-center gap-2">
          <Home className="w-4 h-4 text-gray-400" />
          <p className="text-gray-500 text-sm font-medium">Selamat datang kembali,</p>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">👋 {nama}</h1>
        <p className="text-sm text-gray-500">Sistem Pelaporan Masyarakat - Desa Aman</p>

        {/* Panic Button */}
        <Link href="/panic">
          <div className="group relative bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 active:scale-95 transition-all duration-300 rounded-3xl p-8 text-white shadow-2xl hover:shadow-red-300/60 cursor-pointer overflow-hidden">
            <div className="absolute inset-0 rounded-3xl border-4 border-white/20 group-hover:border-white/40 transition-all duration-300" />
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full group-hover:scale-125 transition-transform duration-500" />
            <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-white/5 rounded-full group-hover:scale-125 transition-transform duration-500" />

            <div className="relative flex items-center gap-6">
              <div className="w-20 h-20 bg-white/25 rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                <AlertTriangle className="w-12 h-12 text-white drop-shadow-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-red-100 text-xs font-semibold uppercase tracking-widest mb-1">Situasi Darurat?</p>
                <h2 className="text-3xl font-extrabold mb-2 drop-shadow">🚨 Tombol Panic</h2>
                <p className="text-red-100 text-sm leading-relaxed">
                  Tekan untuk kirim laporan darurat dengan lokasi GPS real-time.
                </p>
              </div>
              <div className="flex-shrink-0 hidden sm:flex">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <ArrowRight className="w-7 h-7 text-white group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* Stats */}
        <DashboardStats />

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/pengaduan/buat">
            <div className="group bg-white hover:bg-green-50 border-2 border-gray-200 hover:border-green-400 rounded-2xl p-6 transition-all cursor-pointer shadow-sm hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-green-100 to-green-200 group-hover:from-green-200 group-hover:to-green-300 rounded-xl flex items-center justify-center transition-all group-hover:scale-110 flex-shrink-0">
                  <Plus className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-lg">Buat Pengaduan</h3>
                  <p className="text-sm text-gray-600">Laporkan masalah di sekitar Anda</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </div>
            </div>
          </Link>
          <Link href="/riwayat">
            <div className="group bg-white hover:bg-purple-50 border-2 border-gray-200 hover:border-purple-400 rounded-2xl p-6 transition-all cursor-pointer shadow-sm hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-100 to-purple-200 group-hover:from-purple-200 group-hover:to-purple-300 rounded-xl flex items-center justify-center transition-all group-hover:scale-110 flex-shrink-0">
                  <History className="w-6 h-6 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-lg">Riwayat Pengaduan</h3>
                  <p className="text-sm text-gray-600">Pantau status laporan Anda</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Complaints */}
        <ContentCard>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">📋 Pengaduan Terbaru</h2>
            <Link href="/pengaduan">
              <Button variant="outline" size="sm" className="rounded-xl gap-2 hover:bg-green-50 hover:border-green-400 hover:text-green-700 transition-all">
                Lihat Semua <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <PengaduanList />
        </ContentCard>
      </PageContainer>
    </div>
  )
}