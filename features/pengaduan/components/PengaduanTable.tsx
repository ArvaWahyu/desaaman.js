"use client"

import { useState, useEffect } from "react"
import { getDaftarPengaduan } from "../services/pengaduan.service"
import { StatusPengaduan } from "@prisma/client"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { Filter, FileText, ArrowRight, Clock, Loader2, CheckCircle2 } from "lucide-react"

const statusConfig = {
  MENUNGGU: { label: "Menunggu", className: "bg-amber-100 text-amber-700 border border-amber-200" },
  DIPROSES: { label: "Diproses", className: "bg-blue-100 text-blue-700 border border-blue-200" },
  SELESAI: { label: "Selesai", className: "bg-green-100 text-green-700 border border-green-200" },
}

export default function PengaduanTable() {
  const [filter, setFilter] = useState<string>("SEMUA")
  const [loading, setLoading] = useState(true)
  const [pengaduan, setPengaduan] = useState<any[]>([])
  const [error, setError] = useState("")

  useEffect(() => { loadData() }, [])

  const loadData = async () => {
    try {
      const result = await getDaftarPengaduan()
      if (result.success && result.pengaduan) setPengaduan(result.pengaduan)
      else if (result.error) setError(result.error)
    } catch {
      setError("Gagal memuat data pengaduan")
    } finally {
      setLoading(false)
    }
  }

  const filteredData = filter === "SEMUA" ? pengaduan : pengaduan.filter((p) => p.status === filter)

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center">
        <Loader2 className="w-8 h-8 text-green-500 mx-auto mb-3 animate-spin" />
        <p className="text-gray-500 text-sm">Memuat data pengaduan...</p>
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
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="flex-1 sm:w-[160px] h-11 rounded-xl border-gray-300 bg-white shadow-sm text-sm font-medium">
              <SelectValue placeholder="Filter status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="SEMUA">Semua Status</SelectItem>
              <SelectItem value="MENUNGGU">Menunggu</SelectItem>
              <SelectItem value="DIPROSES">Diproses</SelectItem>
              <SelectItem value="SELESAI">Selesai</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <p className="text-xs md:text-sm text-gray-500 font-medium">
          {filteredData.length} dari {pengaduan.length} pengaduan
        </p>
      </div>

      {filteredData.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500 font-medium mb-1">Tidak ada pengaduan</p>
          <p className="text-gray-400 text-sm mb-6 font-medium">Belum ada laporan yang sesuai filter</p>
          <Link href="/pengaduan/buat">
            <Button className="bg-green-600 hover:bg-green-700 rounded-xl h-9 text-sm">
              Buat Pengaduan Pertama
            </Button>
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {filteredData.map((item) => {
            const config = statusConfig[item.status as StatusPengaduan]
            return (
              <Link key={item.id} href={`/pengaduan/${item.id}`}>
                <div className="flex items-center gap-3 px-4 md:px-6 py-3 md:py-4 hover:bg-gray-50 transition-colors cursor-pointer group">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${config.className}`}>
                        {config.label}
                      </span>
                      <span className="text-xs text-gray-500">{item.nomorTiket}</span>
                    </div>
                    <p className="font-medium text-gray-900 truncate text-sm md:text-base">{item.judul}</p>
                    <div className="flex items-center justify-between mt-0.5">
                      <p className="text-xs text-gray-600">{item.kategori.nama}</p>
                      <span className="text-xs text-gray-500 sm:hidden">
                        {new Date(item.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-gray-500 hidden sm:block">
                      {new Date(item.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                    </span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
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
