"use client"

import { useState } from "react"
import { getDaftarPengaduan } from "../services/pengaduan.service"
import { StatusPengaduan } from "@prisma/client"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { Filter, FileText } from "lucide-react"

const statusConfig = {
  MENUNGGU: { label: "Menunggu", variant: "warning" as const },
  DIPROSES: { label: "Diproses", variant: "default" as const },
  SELESAI: { label: "Selesai", variant: "success" as const },
}

export default function PengaduanTable() {
  const [filter, setFilter] = useState<string>("SEMUA")
  const [loading, setLoading] = useState(true)
  const [pengaduan, setPengaduan] = useState<any[]>([])

  useState(() => {
    loadData()
  })

  const loadData = async () => {
    try {
      const result = await getDaftarPengaduan()
      if (result.success && result.pengaduan) {
        setPengaduan(result.pengaduan)
      }
    } catch (error) {
      console.error("Error loading data:", error)
    } finally {
      setLoading(false)
    }
  }

  const filteredData = filter === "SEMUA" 
    ? pengaduan 
    : pengaduan.filter((p) => p.status === filter)

  if (loading) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="text-gray-500">Memuat data...</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[180px] rounded-xl">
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
          <p className="text-sm text-gray-500">
            Menampilkan {filteredData.length} dari {pengaduan.length} pengaduan
          </p>
        </div>

        {filteredData.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">Tidak ada pengaduan ditemukan</p>
            <Link href="/pengaduan/buat">
              <Button className="bg-green-600 hover:bg-green-700 rounded-xl">
                Buat Pengaduan Pertama
              </Button>
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-semibold">Nomor Tiket</TableHead>
                  <TableHead className="font-semibold">Kategori</TableHead>
                  <TableHead className="font-semibold">Judul</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Tanggal</TableHead>
                  <TableHead className="font-semibold text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((item) => {
                  const config = statusConfig[item.status as StatusPengaduan]
                  return (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.nomorTiket}</TableCell>
                      <TableCell>{item.kategori.nama}</TableCell>
                      <TableCell className="max-w-xs truncate">{item.judul}</TableCell>
                      <TableCell>
                        <Badge variant={config.variant}>{config.label}</Badge>
                      </TableCell>
                      <TableCell>
                        {new Date(item.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </TableCell>
                      <TableCell className="text-right">
                        <Link href={`/pengaduan/${item.id}`}>
                          <Button variant="outline" size="sm" className="rounded-xl">
                            Detail
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
