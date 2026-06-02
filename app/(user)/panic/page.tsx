import DaruratForm from "@/features/darurat/components/DaruratForm"

export default function DaruratPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Darurat</h1>
        <p className="text-gray-600">Kirim laporan darurat dengan lokasi GPS</p>
      </div>
      <DaruratForm />
    </div>
  )
}
