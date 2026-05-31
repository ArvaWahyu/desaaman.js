import { getAllDarurat } from "@/features/admin/services/admin.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"
import { AlertTriangle, MapPin } from "lucide-react"

export default async function AdminDaruratPage() {
  const result = await getAllDarurat()

  if (result.error) {
    return <div className="text-red-600">{result.error}</div>
  }

  const darurat = result.success ? result.darurat : []

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "MENUNGGU":
        return <Badge className="bg-yellow-50 text-yellow-700 border-yellow-200">Menunggu</Badge>
      case "DIPROSES":
        return <Badge className="bg-blue-50 text-blue-700 border-blue-200">Diproses</Badge>
      case "SELESAI":
        return <Badge className="bg-green-50 text-green-700 border-green-200">Selesai</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getJenisBadge = (jenis: string) => {
    switch (jenis) {
      case "PENCURIAN":
        return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Pencurian</Badge>
      case "KEBAKARAN":
        return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Kebakaran</Badge>
      case "KECELAKAAN":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Kecelakaan</Badge>
      case "KEKERASAN":
        return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Kekerasan</Badge>
      case "LAINNYA":
        return <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">Lainnya</Badge>
      default:
        return <Badge>{jenis}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Laporan Darurat</h1>
        <p className="text-gray-600 mt-1">Kelola semua laporan darurat warga</p>
      </div>

      <Card className="shadow-lg border-gray-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-900">Daftar Laporan Darurat</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Jenis Darurat</TableHead>
                <TableHead>Pelapor</TableHead>
                <TableHead>Lokasi</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {darurat.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                    Belum ada laporan darurat
                  </TableCell>
                </TableRow>
              ) : (
                darurat.map((d: any) => (
                  <TableRow key={d.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium text-sm">{d.id.slice(0, 8)}...</TableCell>
                    <TableCell>{getJenisBadge(d.jenis)}</TableCell>
                    <TableCell>{d.user.nama}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        {d.latitude.toFixed(6)}, {d.longitude.toFixed(6)}
                      </div>
                    </TableCell>
                    <TableCell>
                      {new Date(d.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell>{getStatusBadge(d.status)}</TableCell>
                    <TableCell>
                      <Link
                        href={`/admin/darurat/${d.id}`}
                        className="text-green-600 hover:underline font-medium"
                      >
                        Detail
                      </Link>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
