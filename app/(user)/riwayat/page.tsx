import PengaduanTable from "@/features/pengaduan/components/PengaduanTable"

export default function RiwayatPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Riwayat Pengaduan</h1>
        <p className="text-gray-600">Lihat semua riwayat laporan pengaduan Anda</p>
      </div>
      <PengaduanTable />
    </div>
  )
}
