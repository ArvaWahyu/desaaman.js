import { getAllPengaduan } from "@/features/admin/services/admin.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import Link from "next/link"

export default async function AdminPengaduanPage() {
  const result = await getAllPengaduan()

  if (result.error) {
    return <div className="text-red-600">{result.error}</div>
  }

  const pengaduan = result.success ? result.pengaduan : []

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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pengaduan</h1>
        <p className="text-gray-600 mt-1">Kelola semua laporan pengaduan warga</p>
      </div>

      <Card className="shadow-lg border-gray-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-900">Daftar Pengaduan</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nomor Tiket</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Pelapor</TableHead>
                <TableHead>Judul</TableHead>
                <TableHead>Tanggal</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pengaduan.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                    Belum ada pengaduan
                  </TableCell>
                </TableRow>
              ) : (
                pengaduan.map((p: any) => (
                  <TableRow key={p.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">{p.nomorTiket}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-gray-50">
                        {p.kategori.nama}
                      </Badge>
                    </TableCell>
                    <TableCell>{p.user.nama}</TableCell>
                    <TableCell>{p.judul}</TableCell>
                    <TableCell>
                      {new Date(p.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                    <TableCell>{getStatusBadge(p.status)}</TableCell>
                    <TableCell>
                      <Link
                        href={`/admin/pengaduan/${p.id}`}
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
