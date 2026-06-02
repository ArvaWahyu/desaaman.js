import { getPengaduanByIdAdmin, updatePengaduanStatus } from "@/features/admin/services/admin.service"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Clock, User, MapPin, Calendar, FileText } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"

export default async function AdminPengaduanDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const result = await getPengaduanByIdAdmin(params.id)

  if (result.error) {
    return <div className="text-red-600">{result.error}</div>
  }

  const pengaduan = result.success ? result.pengaduan : null

  if (!pengaduan) {
    return <div className="text-gray-600">Pengaduan tidak ditemukan</div>
  }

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

  async function updateStatus(formData: FormData) {
    "use server"
    const statusBaru = formData.get("statusBaru") as string
    const catatan = formData.get("catatan") as string

    const result = await updatePengaduanStatus(params.id, statusBaru as any, catatan)

    if (result.success) {
      redirect(`/admin/pengaduan/${params.id}`)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/pengaduan">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Detail Pengaduan</h1>
          <p className="text-gray-600 mt-1">{pengaduan.nomorTiket}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Informasi Pengaduan */}
        <Card className="shadow-lg border-gray-200">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">Informasi Pengaduan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Judul</p>
                <p className="font-medium text-gray-900">{pengaduan.judul}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Kategori</p>
                <Badge variant="outline" className="bg-gray-50">
                  {pengaduan.kategori.nama}
                </Badge>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Deskripsi</p>
                <p className="text-gray-900 whitespace-pre-wrap">{pengaduan.deskripsi}</p>
              </div>
            </div>

            {pengaduan.lokasi && (
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gray-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm text-gray-500">Lokasi</p>
                  <p className="text-gray-900">{pengaduan.lokasi}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Tanggal</p>
                <p className="text-gray-900">
                  {new Date(pengaduan.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Pelapor</p>
                <p className="text-gray-900">{pengaduan.user.nama}</p>
                <p className="text-sm text-gray-500">{pengaduan.user.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-gray-500 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-500">Status</p>
                {getStatusBadge(pengaduan.status)}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Form Tanggapan */}
        <Card className="shadow-lg border-gray-200">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">Tanggapan Admin</CardTitle>
            <CardDescription>
              Update status dan berikan catatan tanggapan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={updateStatus} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="statusBaru">Status Baru</Label>
                <Select name="statusBaru" defaultValue={pengaduan.status} required>
                  <SelectTrigger className="rounded-xl bg-white text-gray-900 border border-gray-300">
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                  <SelectContent className="bg-white text-gray-900 border border-gray-200 shadow-md rounded-md z-50">
                    <SelectItem value="MENUNGGU" className="text-gray-900 hover:bg-green-50 cursor-pointer">
                      Menunggu
                    </SelectItem>
                    <SelectItem value="DIPROSES" className="text-gray-900 hover:bg-green-50 cursor-pointer">
                      Diproses
                    </SelectItem>
                    <SelectItem value="SELESAI" className="text-gray-900 hover:bg-green-50 cursor-pointer">
                      Selesai
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="catatan">Catatan Admin</Label>
                <Textarea
                  id="catatan"
                  name="catatan"
                  placeholder="Tulis catatan tanggapan admin..."
                  rows={4}
                  className="rounded-xl bg-white text-gray-900 placeholder:text-gray-500 border border-gray-300"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl h-11 font-semibold"
              >
                Simpan Perubahan
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Riwayat Status */}
      <Card className="shadow-lg border-gray-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-900">Riwayat Status</CardTitle>
        </CardHeader>
        <CardContent>
          {pengaduan.statusHistory.length === 0 ? (
            <p className="text-gray-500 text-center py-4">Belum ada riwayat status</p>
          ) : (
            <div className="space-y-4">
              {pengaduan.statusHistory.map((history: any) => (
                <div key={history.id} className="border-l-2 border-green-500 pl-4 pb-4 last:pb-0">
                  <div className="flex items-center gap-2 mb-2">
                    {getStatusBadge(history.statusBaru)}
                    <span className="text-sm text-gray-500">
                      {new Date(history.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  {history.catatan && (
                    <p className="text-gray-900">{history.catatan}</p>
                  )}
                  {history.statusSebelumnya && (
                    <p className="text-sm text-gray-500">
                      Status sebelumnya: {history.statusSebelumnya}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
