import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusPengaduan } from "@prisma/client"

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
  MENUNGGU: { label: "Menunggu", variant: "warning" as const },
  DIPROSES: { label: "Diproses", variant: "default" as const },
  SELESAI: { label: "Selesai", variant: "success" as const },
}

export default function PengaduanCard({
  id,
  nomorTiket,
  judul,
  deskripsi,
  status,
  kategoriNama,
  createdAt,
}: PengaduanCardProps) {
  const config = statusConfig[status]

  return (
    <Link href={`/pengaduan/${id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-lg">{judul}</CardTitle>
              <CardDescription className="mt-1">
                {nomorTiket} • {kategoriNama}
              </CardDescription>
            </div>
            <Badge variant={config.variant}>{config.label}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 line-clamp-2">{deskripsi}</p>
          <p className="text-xs text-gray-400 mt-2">
            {new Date(createdAt).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </CardContent>
      </Card>
    </Link>
  )
}
