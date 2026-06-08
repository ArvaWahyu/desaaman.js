import { getPengaduanByIdAdmin, updatePengaduanStatus } from "@/features/admin/services/admin.service"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, User, MapPin, Calendar, FileText, Tag, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { PageContainer, ContentCard } from "@/components/layout"

const statusStyle: Record<string, string> = {
  MENUNGGU: "bg-amber-100 text-amber-800",
  DIPROSES: "bg-blue-100 text-blue-800",
  SELESAI: "bg-green-100 text-green-800",
}
const statusLabel: Record<string, string> = { MENUNGGU: "Menunggu", DIPROSES: "Diproses", SELESAI: "Selesai" }

function InfoRow({ icon: Icon, label, children }: { icon: any; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 py-4 border-b border-gray-200 last:border-0">
      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 text-gray-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">{label}</p>
        <div className="text-sm text-gray-900 font-medium">{children}</div>
      </div>
    </div>
  )
}

export default async function AdminPengaduanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const result = await getPengaduanByIdAdmin(id)

  if (result.error) {
    return (
      <div className="min-h-screen bg-slate-100">
        <PageContainer className="py-6">
          <ContentCard className="bg-red-50 border-red-200">
            <p className="text-red-700 font-semibold">{result.error}</p>
          </ContentCard>
        </PageContainer>
      </div>
    )
  }

  const pengaduan = result.pengaduan
  if (!pengaduan) {
    return (
      <div className="min-h-screen bg-slate-100">
        <PageContainer className="py-6">
          <ContentCard>
            <p className="text-gray-500 font-medium">Pengaduan tidak ditemukan</p>
          </ContentCard>
        </PageContainer>
      </div>
    )
  }

  async function updateStatus(formData: FormData) {
    "use server"
    const statusBaru = formData.get("statusBaru") as string
    const catatan = formData.get("catatan") as string
    const result = await updatePengaduanStatus(id, statusBaru as any, catatan)
    if (result.success) redirect(`/admin/pengaduan/${id}`)
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <PageContainer className="py-6 space-y-6">
        {/* Back + Header */}
        <div className="flex items-center gap-4">
          <Link href="/admin/pengaduan">
            <Button variant="outline" className="h-11 rounded-xl">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Kembali
            </Button>
          </Link>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-gray-900 truncate">{pengaduan.judul}</h1>
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${statusStyle[pengaduan.status]}`}>
                {statusLabel[pengaduan.status]}
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-1 font-mono">{pengaduan.nomorTiket}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Detail Pengaduan */}
          <div className="lg:col-span-2 space-y-6">
            <ContentCard>
              <h2 className="font-bold text-gray-900 text-lg mb-4">Detail Pengaduan</h2>
              <InfoRow icon={Tag} label="Kategori">
                <span className="inline-flex items-center text-sm font-semibold bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg">
                  {pengaduan.kategori.nama}
                </span>
              </InfoRow>
              <InfoRow icon={FileText} label="Deskripsi">
                <p className="whitespace-pre-wrap leading-relaxed font-medium">{pengaduan.deskripsi}</p>
              </InfoRow>
              {pengaduan.lokasi && (
                <InfoRow icon={MapPin} label="Lokasi">
                  {pengaduan.lokasi}
                </InfoRow>
              )}
              <InfoRow icon={Calendar} label="Tanggal Laporan">
                {new Date(pengaduan.createdAt).toLocaleString("id-ID", {
                  day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
                })}
              </InfoRow>
              <InfoRow icon={User} label="Pelapor">
                <p className="font-bold">{pengaduan.user.nama}</p>
                <p className="text-gray-500 text-sm font-medium">{pengaduan.user.email}</p>
              </InfoRow>
            </ContentCard>

            {/* Riwayat Status */}
            <ContentCard>
              <h2 className="font-bold text-gray-900 text-lg mb-4">Riwayat Status</h2>
              {pengaduan.statusHistory.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-4 font-medium">Belum ada riwayat</p>
              ) : (
                <div className="space-y-4">
                  {pengaduan.statusHistory.map((h: any, i: number) => (
                    <div key={h.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${statusStyle[h.statusBaru]}`}>
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        {i < pengaduan.statusHistory.length - 1 && (
                          <div className="w-px flex-1 bg-gray-200 my-1" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`text-sm font-semibold px-3 py-1 rounded-full ${statusStyle[h.statusBaru]}`}>
                            {statusLabel[h.statusBaru]}
                          </span>
                          <span className="text-sm text-gray-600 font-medium">
                            {new Date(h.createdAt).toLocaleString("id-ID", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                          </span>
                        </div>
                        {h.catatan && (
                          <p className="text-sm text-gray-700 bg-gray-100 rounded-xl px-4 py-3 font-medium">{h.catatan}</p>
                        )}
                        {h.statusSebelumnya && (
                          <p className="text-sm text-gray-500 mt-1 font-medium">dari: {statusLabel[h.statusSebelumnya]}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ContentCard>
          </div>

          {/* Sidebar: Tanggapan Admin */}
          <div>
            <ContentCard className="sticky top-6">
              <h2 className="font-bold text-gray-900 text-lg mb-1">Tanggapan Admin</h2>
              <p className="text-sm text-gray-500 mb-6 font-medium">Update status pengaduan</p>
              <form action={updateStatus} className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-gray-700">Status Baru</Label>
                  <Select name="statusBaru" defaultValue={pengaduan.status} required>
                    <SelectTrigger className="h-12 rounded-xl border-2 border-gray-300 bg-white text-sm font-medium shadow-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="MENUNGGU">Menunggu</SelectItem>
                      <SelectItem value="DIPROSES">Diproses</SelectItem>
                      <SelectItem value="SELESAI">Selesai</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-gray-700">Catatan</Label>
                  <Textarea
                    name="catatan"
                    placeholder="Tulis catatan tanggapan..."
                    rows={4}
                    className="rounded-xl border-2 border-gray-300 bg-white resize-none text-sm font-medium shadow-sm focus:border-green-500 focus:ring-2 focus:ring-green-100"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-12 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-base"
                >
                  Simpan Perubahan
                </Button>
              </form>
            </ContentCard>
          </div>
        </div>
      </PageContainer>
    </div>
  )
}