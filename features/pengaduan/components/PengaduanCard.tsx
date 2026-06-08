import Link from "next/link"
import { StatusPengaduan } from "@prisma/client"
import { Clock, MapPin, ArrowRight } from "lucide-react"

interface PengaduanCardProps {
  id: string
  nomorTiket: string
  judul: string
  deskripsi: string
  status: StatusPengaduan
  kategoriNama: string
  createdAt: Date
}

const statusConfig = {
  MENUNGGU: { label: "Menunggu", className: "bg-amber-100 text-amber-800 border border-amber-200" },
  DIPROSES: { label: "Diproses", className: "bg-blue-100 text-blue-800 border border-blue-200" },
  SELESAI: { label: "Selesai", className: "bg-green-100 text-green-800 border border-green-200" },
}

export default function PengaduanCard({ id, nomorTiket, judul, deskripsi, status, kategoriNama, createdAt }: PengaduanCardProps) {
  const config = statusConfig[status]

  return (
    <Link href={`/pengaduan/${id}`}>
      <div className="group bg-white border border-gray-200 rounded-2xl p-4 md:p-5 hover:border-green-300 hover:shadow-md transition-all cursor-pointer">
        <div className="flex flex-wrap justify-between items-start gap-2 mb-2 md:mb-3">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${config.className}`}>
            {config.label}
          </span>
          <span className="text-xs text-gray-500 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span className="hidden sm:inline">{new Date(createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
            <span className="sm:hidden">{new Date(createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short" })}</span>
          </span>
        </div>

        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1 group-hover:text-green-700 transition-colors text-sm md:text-base">{judul}</h3>
        <p className="text-xs md:text-sm text-gray-600 line-clamp-2 mb-2 md:mb-3 font-medium">{deskripsi}</p>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-xs font-medium text-gray-600 truncate">{nomorTiket}</span>
            <span className="text-gray-400 flex-shrink-0">•</span>
            <span className="text-xs text-gray-600 truncate">{kategoriNama}</span>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-green-500 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
        </div>
      </div>
    </Link>
  )
}
