"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { getDaftarPengaduan } from "@/features/pengaduan/services/pengaduan.service"
import { getDaftarLaporanDarurat } from "@/features/darurat/services/darurat.service"
import { Filter, FileText, AlertTriangle, ArrowRight, Clock, Loader2 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type JenisFilter = "SEMUA" | "PENGADUAN" | "DARURAT"
type StatusFilter = "SEMUA" | "MENUNGGU" | "DIPROSES" | "SELESAI"

const statusConfig = {
  MENUNGGU: { label: "Menunggu", className: "bg-amber-100 text-amber-700 border border-amber-200" },
  DIPROSES: { label: "Diproses", className: "bg-blue-100 text-blue-700 border border-blue-200" },
  SELESAI:  { label: "Selesai",  className: "bg-green-100 text-green-700 border border-green-200" },
}

const jenisDaruratLabel: Record<string, string> = {
  PENCURIAN:  "🔓 Pencurian",
  KEBAKARAN:  "🔥 Kebakaran",
  KECELAKAAN: "🚑 Kecelakaan",
  KEKERASAN:  "⚠️ Kekerasan",
  LAINNYA:    "🆘 Darurat Lainnya",
}

type UnifiedItem = {
  id: string
  type: "PENGADUAN" | "DARURAT"
  judul: string
  subtitle: string
  status: "MENUNGGU" | "DIPROSES" | "SELESAI"
  createdAt: Date | string
  href: string
}

export default function RiwayatList() {
  const [items, setItems] = useState<UnifiedItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [jenisFilter, setJenisFilter] = useState<JenisFilter>("SEMUA")
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("SEMUA")

  useEffect(() => {
    loadAll()
  }, [])

  const loadAll = async () => {
    try {
      const [pengaduanRes, daruratRes] = await Promise.all([
        getDaftarPengaduan(),
        getDaftarLaporanDarurat(),
      ])

      const pengaduanItems: UnifiedItem[] = (pengaduanRes.pengaduan ?? []).map((p: any) => ({
        id: p.id,
        type: "PENGADUAN",
        judul: p.judul,
        subtitle: `${p.nomorTiket} · ${p.kategori.nama}`,
        status: p.status,
        createdAt: p.createdAt,
        href: `/pengaduan/${p.id}`,
      }))

      const daruratItems: UnifiedItem[] = (daruratRes.laporan ?? []).map((d: any) => ({
        id: d.id,
        type: "DARURAT",
        judul: jenisDaruratLabel[d.jenis] ?? d.jenis,
        subtitle: d.deskripsi ? d.deskripsi.slice(0, 60) + (d.deskripsi.length > 60 ? "…" : "") : "Laporan darurat",
        status: d.status,
        createdAt: d.createdAt,
        href: `/pengaduan/${d.id}`, // will update if darurat has its own page
      }))

      // Merge & sort by newest first
      const merged = [...pengaduanItems, ...daruratItems].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )

      setItems(merged)
    } catch {
      setError("Gagal memuat riwayat")
    } finally {
      setLoading(false)
    }
  }

  const filtered = items.filter((item) => {
    if (jenisFilter !== "SEMUA" && item.type !== jenisFilter) return false
    if (statusFilter !== "SEMUA" && item.status !== statusFilter) return false
    return true
  })

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
        <Loader2 className="w-8 h-8 text-green-500 mx-auto mb-3 animate-spin" />
        <p className="text-gray-500 text-sm">Memuat riwayat...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
        <p className="text-red-600 text-sm">{error}</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 px-4 md:px-6 py-3 md:py-4 border-b border-gray-200">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />

          {/* Jenis filter */}
          <Select value={jenisFilter} onValueChange={(v) => setJenisFilter(v as JenisFilter)}>
            <SelectTrigger className="flex-1 sm:w-[140px] h-11 rounded-xl border-gray-300 bg-white shadow-sm text-sm font-medium">
              <SelectValue placeholder="Jenis" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="SEMUA">Semua Jenis</SelectItem>
              <SelectItem value="PENGADUAN">📋 Pengaduan</SelectItem>
              <SelectItem value="DARURAT">🚨 Darurat</SelectItem>
            </SelectContent>
          </Select>

          {/* Status filter */}
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as StatusFilter)}>
            <SelectTrigger className="flex-1 sm:w-[140px] h-11 rounded-xl border-gray-300 bg-white shadow-sm text-sm font-medium">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="SEMUA">Semua Status</SelectItem>
              <SelectItem value="MENUNGGU">Menunggu</SelectItem>
              <SelectItem value="DIPROSES">Diproses</SelectItem>
              <SelectItem value="SELESAI">Selesai</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <p className="text-xs md:text-sm text-gray-500 font-medium flex-shrink-0">
          {filtered.length} dari {items.length} laporan
        </p>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500 font-medium mb-1">Tidak ada laporan</p>
          <p className="text-gray-400 text-sm font-medium">Belum ada riwayat yang sesuai filter</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {filtered.map((item) => {
            const config = statusConfig[item.status]
            const isDarurat = item.type === "DARURAT"

            return (
              <Link key={`${item.type}-${item.id}`} href={isDarurat ? "#" : item.href}>
                <div className="flex items-center gap-3 px-4 md:px-6 py-3 md:py-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                  {/* Type icon */}
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    isDarurat ? "bg-red-100" : "bg-green-100"
                  }`}>
                    {isDarurat
                      ? <AlertTriangle className="w-4 h-4 text-red-600" />
                      : <FileText className="w-4 h-4 text-green-600" />
                    }
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${config.className}`}>
                        {config.label}
                      </span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        isDarurat
                          ? "bg-red-100 text-red-600 border border-red-200"
                          : "bg-green-100 text-green-700 border border-green-200"
                      }`}>
                        {isDarurat ? "🚨 Darurat" : "📋 Pengaduan"}
                      </span>
                    </div>
                    <p className="font-medium text-gray-900 truncate text-sm md:text-base">{item.judul}</p>
                    <p className="text-xs text-gray-600 truncate mt-0.5 font-medium">{item.subtitle}</p>
                  </div>

                  {/* Date + arrow */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-gray-500 hidden sm:block">
                      {new Date(item.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric", month: "short", year: "numeric"
                      })}
                    </span>
                    <span className="text-xs text-gray-500 sm:hidden">
                      {new Date(item.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric", month: "short"
                      })}
                    </span>
                    {!isDarurat && (
                      <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                    )}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
