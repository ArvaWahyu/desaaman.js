import PengaduanTable from "@/features/pengaduan/components/PengaduanTable"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PengaduanPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Daftar Pengaduan</h1>
          <p className="text-gray-600">Kelola semua laporan pengaduan Anda</p>
        </div>
        <Link href="/pengaduan/buat">
          <Button className="bg-green-600 hover:bg-green-700 rounded-xl">Buat Pengaduan</Button>
        </Link>
      </div>
      <PengaduanTable />
    </div>
  )
}
