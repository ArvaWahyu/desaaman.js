import ProfilForm from "@/features/profil/components/ProfilForm"

export default function ProfilPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Profil</h1>
        <p className="text-gray-600">Kelola informasi profil Anda</p>
      </div>
      <ProfilForm />
    </div>
  )
}
