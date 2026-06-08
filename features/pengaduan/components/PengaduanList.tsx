import { getDaftarPengaduan } from "../services/pengaduan.service"
import PengaduanCard from "./PengaduanCard"
import Link from "next/link"

export default async function PengaduanList() {
  const result = await getDaftarPengaduan()

  if (result.error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
        {result.error}
      </div>
    )
  }

  if (!result.pengaduan || result.pengaduan.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Belum ada pengaduan</p>
        <Link
          href="/pengaduan/buat"
          className="inline-block mt-4 text-green-600 hover:underline font-medium"
        >
          Buat pengaduan pertama Anda
        </Link>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {result.pengaduan.map((pengaduan) => (
        <PengaduanCard
          key={pengaduan.id}
          id={pengaduan.id}
          nomorTiket={pengaduan.nomorTiket}
          judul={pengaduan.judul}
          deskripsi={pengaduan.deskripsi}
          status={pengaduan.status}
          kategoriNama={pengaduan.kategori.nama}
          createdAt={pengaduan.createdAt}
        />
      ))}
    </div>
  )
}
