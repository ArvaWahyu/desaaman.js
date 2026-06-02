import Link from "next/link"
import { auth, signOut } from "@/lib/auth"

export default async function Header() {
  const session = await auth()

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold text-gray-900">
            Desa Aman
          </Link>
          
          {session ? (
            <nav className="flex items-center space-x-6">
              <Link 
                href="/beranda" 
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                Beranda
              </Link>
              <Link 
                href="/pengaduan" 
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                Pengaduan
              </Link>
              <Link 
                href="/riwayat" 
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                Riwayat
              </Link>
              <Link 
                href="/profil" 
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                Profil
              </Link>
              <Link 
                href="/darurat" 
                className="text-red-600 hover:text-red-700 font-bold"
              >
                Darurat
              </Link>
              <form
                action={async () => {
                  "use server"
                  await signOut({ redirectTo: "/masuk" })
                }}
              >
                <button
                  type="submit"
                  className="text-gray-700 hover:text-gray-900 font-medium"
                >
                  Keluar
                </button>
              </form>
            </nav>
          ) : (
            <nav className="flex items-center space-x-4">
              <Link 
                href="/masuk" 
                className="text-gray-700 hover:text-gray-900 font-medium"
              >
                Masuk
              </Link>
              <Link 
                href="/daftar" 
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium"
              >
                Daftar
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
