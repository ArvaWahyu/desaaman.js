"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Home, FileText, PlusCircle, History, User, AlertTriangle, LogOut, Menu, X, ChevronDown } from "lucide-react"
import { logoutAction } from "@/features/auth/actions/auth.action"
import { useState, useRef, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useUserProfile } from "@/hooks/useUserProfile"

// Menu utama tanpa Profil
const navItems = [
  { href: "/beranda", icon: Home, label: "Beranda" },
  { href: "/pengaduan", icon: FileText, label: "Pengaduan" },
  { href: "/pengaduan/buat", icon: PlusCircle, label: "Buat Laporan" },
  { href: "/riwayat", icon: History, label: "Riwayat" },
]

// Semua menu untuk mobile bottom nav (termasuk Profil)
const allMenuItems = [
  { href: "/beranda", icon: Home, label: "Beranda" },
  { href: "/pengaduan", icon: FileText, label: "Pengaduan" },
  { href: "/pengaduan/buat", icon: PlusCircle, label: "Buat Laporan" },
  { href: "/riwayat", icon: History, label: "Riwayat" },
  { href: "/profil", icon: User, label: "Profil" },
]

function NavItem({ href, icon: Icon, label, onClick }: { href: string; icon: any; label: string; onClick?: () => void }) {
  const pathname = usePathname()
  const isActive = pathname === href || (href !== "/beranda" && pathname.startsWith(href))
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center gap-2 px-3 lg:px-4 py-2 rounded-xl transition-all text-sm font-medium whitespace-nowrap ${
        isActive
          ? "bg-green-600 text-white shadow-sm"
          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      }`}
    >
      <Icon className="w-4 h-4 flex-shrink-0" />
      {label}
    </Link>
  )
}

// Avatar component dengan foto profil
function Avatar({ src, name, size = "md", className = "" }: { src?: string | null; name: string; size?: "sm" | "md" | "lg"; className?: string }) {
  const sizeClasses = {
    sm: "w-6 h-6 text-xs",
    md: "w-7 h-7 text-xs",
    lg: "w-9 h-9 text-sm",
  }

  const initial = name.charAt(0).toUpperCase()

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizeClasses[size]} rounded-full object-cover ${className}`}
      />
    )
  }

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-green-600 flex items-center justify-center text-white font-bold flex-shrink-0 ${className}`}>
      {initial}
    </div>
  )
}

export default function UserLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileDropOpen, setProfileDropOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)
  const { data: session } = useSession()
  const { profile } = useUserProfile()

  const nama = profile?.nama || session?.user?.name || session?.user?.email || "Pengguna"
  const fotoProfil = profile?.fotoProfil || session?.user?.image
  const isProfilActive = pathname === "/profil"

  // Close profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileDropOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Desktop & Tablet Top Navbar ── */}
      <header className="hidden md:block bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="w-full px-4 lg:px-8">
          <div className="flex items-center h-16">

            {/* Left: Logo */}
            <Link href="/beranda" className="flex items-center gap-2.5 flex-shrink-0 w-44 lg:w-52">
              <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-gray-900 text-sm lg:text-base">Desa Aman</span>
                <p className="text-[10px] lg:text-xs text-gray-500 leading-none">Sistem Pelaporan</p>
              </div>
            </Link>

            {/* Center: Main Nav — absolutely centered */}
            <nav className="flex-1 flex items-center justify-center gap-1 lg:gap-2">
              {navItems.map((item) => (
                <NavItem key={item.href} {...item} />
              ))}
            </nav>

            {/* Right: Profile dropdown */}
            <div ref={profileRef} className="flex-shrink-0 w-44 lg:w-52 flex justify-end relative">
              <button
                onClick={() => setProfileDropOpen(!profileDropOpen)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all text-sm font-medium ${
                  isProfilActive || profileDropOpen
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {/* Avatar dengan foto */}
                <Avatar
                  src={fotoProfil}
                  name={nama}
                  size="md"
                  className={isProfilActive || profileDropOpen ? "" : ""}
                />
                <span className="hidden lg:inline max-w-[100px] truncate">{nama}</span>
                <ChevronDown className={`w-3.5 h-3.5 flex-shrink-0 transition-transform ${profileDropOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown */}
              {profileDropOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden z-50">
                  {/* User info */}
                  <div className="px-4 py-3 border-b border-gray-200 bg-gray-100">
                    <div className="flex items-center gap-3">
                      <Avatar src={fotoProfil} name={nama} size="lg" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{nama}</p>
                        <p className="text-xs text-gray-500 truncate">{session?.user?.email || ""}</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu items */}
                  <div className="p-2">
                    <Link
                      href="/profil"
                      onClick={() => setProfileDropOpen(false)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isProfilActive ? "bg-green-50 text-green-700" : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <User className="w-4 h-4" />
                      Edit Profil
                    </Link>
                  </div>

                  {/* Divider + Logout */}
                  <div className="px-2 pb-2 border-t border-gray-200 pt-2">
                    <form action={logoutAction}>
                      <button
                        type="submit"
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Keluar
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile Header ── */}
      <header className="md:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/beranda" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-gray-900 text-sm">Desa Aman</span>
              <p className="text-[10px] text-gray-500 leading-none">Sistem Pelaporan</p>
            </div>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-200 bg-white shadow-lg">
            <nav className="px-3 py-3 space-y-1">
              {allMenuItems.map((item) => (
                <NavItem key={item.href} {...item} onClick={() => setMobileMenuOpen(false)} />
              ))}
              <div className="pt-1 border-t border-gray-200 mt-1">
                <form action={logoutAction}>
                  <button
                    type="submit"
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    Keluar
                  </button>
                </form>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* ── Main Content ── */}
      <main className="pb-20 md:pb-6">
        {children}
      </main>

      {/* ── Bottom Navigation — Mobile only ── */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-1 flex z-40"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        {allMenuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/beranda" && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 rounded-lg transition-colors ${
                isActive ? "text-green-600" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

    </div>
  )
}