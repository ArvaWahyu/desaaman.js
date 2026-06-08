"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { LayoutDashboard, FileText, AlertTriangle, Users, LogOut, Shield, User } from "lucide-react"
import { logoutAction } from "@/features/auth/actions/auth.action"
import { useSession } from "next-auth/react"
import { useUserProfile } from "@/hooks/useUserProfile"

const menuItems = [
  { href: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/pengaduan", icon: FileText, label: "Pengaduan" },
  { href: "/admin/darurat", icon: AlertTriangle, label: "Darurat" },
  { href: "/admin/pengguna", icon: Users, label: "Pengguna" },
]

function NavItem({ href, icon: Icon, label }: { href: string; icon: any; label: string }) {
  const pathname = usePathname()
  const isActive = pathname === href || pathname.startsWith(href + "/")
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
        isActive
          ? "bg-green-600 text-white shadow-sm"
          : "text-slate-400 hover:bg-slate-700 hover:text-white"
      }`}
    >
      <Icon className="w-4 h-4 flex-shrink-0" />
      {label}
    </Link>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { data: session } = useSession()
  const { profile } = useUserProfile()

  const nama = profile?.nama || session?.user?.name || "Admin"
  const fotoProfil = profile?.fotoProfil || session?.user?.image

  // Avatar component
  const Avatar = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => {
    const sizeClasses = {
      sm: "w-6 h-6 text-xs",
      md: "w-8 h-8 text-sm",
      lg: "w-10 h-10 text-base",
    }

    if (fotoProfil) {
      return (
        <img
          src={fotoProfil}
          alt={nama}
          className={`${sizeClasses[size]} rounded-full object-cover`}
        />
      )
    }

    return (
      <div className={`${sizeClasses[size]} rounded-full bg-green-600 flex items-center justify-center text-white font-bold`}>
        {nama.charAt(0).toUpperCase()}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-slate-900 fixed h-full">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-slate-700/50">
          <Link href="/admin/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-bold text-white text-sm leading-tight">Desa Aman</p>
              <p className="text-xs text-slate-400 leading-tight">Admin Panel</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {menuItems.map((item) => (
            <NavItem key={item.href} {...item} />
          ))}
        </nav>

        {/* User Profile */}
        <div className="px-3 pb-3">
          <div className="bg-slate-800/50 rounded-xl p-3">
            <Link href="/admin/profile" className="flex items-center gap-3 hover:bg-slate-700/50 rounded-lg p-2 -mx-2 transition-colors">
              <Avatar size="md" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{nama}</p>
                <p className="text-xs text-slate-400 truncate">{session?.user?.email || "admin@desaaman.id"}</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Logout */}
        <div className="px-3 pb-4 border-t border-slate-700/50 pt-3">
          <form action={logoutAction}>
            <button
              type="submit"
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-700 hover:text-white transition-all"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </button>
          </form>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 md:ml-56">
        {/* Mobile Header */}
        <header className="md:hidden bg-slate-900 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-green-500 rounded-lg flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-white text-sm">Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <Avatar size="sm" />
          </div>
        </header>

        {/* Content */}
        <main className="p-4 md:p-6 lg:p-8 pb-24 md:pb-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 px-1 py-1 flex z-40">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-lg transition-colors ${
                isActive ? "text-green-400" : "text-slate-500 hover:text-slate-300"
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