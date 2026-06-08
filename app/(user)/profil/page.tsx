import ProfilForm from "@/features/profil/components/ProfilForm"
import { Shield } from "lucide-react"
import { PageContainer, ContentCard } from "@/components/layout"

export default function ProfilPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <PageContainer className="py-6 space-y-6">
        {/* Security Info Banner */}
        <ContentCard className="flex items-start gap-4 border-l-4 border-l-blue-500">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">Keamanan Data</h3>
            <p className="text-sm text-gray-600">
              Informasi pribadi Anda dilindungi dengan enkripsi. Pastikan data yang Anda masukkan adalah data yang valid.
            </p>
          </div>
        </ContentCard>

        {/* Form */}
        <ProfilForm />
      </PageContainer>
    </div>
  )
}