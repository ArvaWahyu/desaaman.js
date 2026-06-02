export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Desa Aman</h3>
            <p className="text-gray-400 text-sm">
              Aplikasi layanan pengaduan masyarakat dan pelaporan darurat berbasis web untuk warga desa.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Layanan</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Pengaduan Masyarakat</li>
              <li>Laporan Darurat</li>
              <li>Riwayat Pengaduan</li>
              <li>Profil Pengguna</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: info@desaaman.id</li>
              <li>Telepon: (021) 123-4567</li>
              <li>Alamat: Kantor Desa</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Desa Aman. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  )
}
