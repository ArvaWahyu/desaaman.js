import { getStatistikPengaduan } from "@/features/pengaduan/services/pengaduan.service"
import { FileText, Clock, Activity, CheckCircle2 } from "lucide-react"
import { ContentCard } from "@/components/layout"

const statItems = [
  { key: "total", label: "Total Pengaduan", icon: FileText, color: "text-blue-600", bg: "bg-blue-100", border: "border-blue-200" },
  { key: "menunggu", label: "Menunggu", icon: Clock, color: "text-amber-600", bg: "bg-amber-100", border: "border-amber-200" },
  { key: "diproses", label: "Diproses", icon: Activity, color: "text-indigo-600", bg: "bg-indigo-100", border: "border-indigo-200" },
  { key: "selesai", label: "Selesai", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-100", border: "border-green-200" },
]

export default async function DashboardStats() {
  const result = await getStatistikPengaduan()

  if (result.error) {
    return (
      <ContentCard className="bg-red-50 border-red-200">
        <p className="text-red-700">{result.error}</p>
      </ContentCard>
    )
  }

  const statistik = result.statistik || { total: 0, menunggu: 0, diproses: 0, selesai: 0 }

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statItems.map((item) => {
        const Icon = item.icon
        const value = statistik[item.key as keyof typeof statistik]
        return (
          <ContentCard key={item.key} className={`${item.bg} border-2 ${item.border}`}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-semibold text-gray-700">{item.label}</span>
              <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${item.color}`} />
              </div>
            </div>
            <div className={`text-3xl font-bold ${item.color}`}>{value}</div>
          </ContentCard>
        )
      })}
    </div>
  )
}