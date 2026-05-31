import { getPengaduanById } from "@/features/pengaduan/services/pengaduan.service"
import PengaduanDetail from "@/features/pengaduan/components/PengaduanDetail"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function PengaduanDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const result = await getPengaduanById(params.id)

  if (result.error) {
    return (
      <div>
        <div className="mb-4">
          <Link href="/pengaduan">
            <Button variant="outline">Kembali</Button>
          </Link>
        </div>
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {result.error}
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4">
        <Link href="/pengaduan">
          <Button variant="outline">Kembali</Button>
        </Link>
      </div>
      <PengaduanDetail pengaduan={result.pengaduan} />
    </div>
  )
}
