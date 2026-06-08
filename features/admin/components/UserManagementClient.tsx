"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import {
  Trash2, Lock, Unlock, KeyRound, Download,
  Mail, Phone, Calendar, FileText, AlertTriangle, X, Check, Copy
} from "lucide-react"
import { deleteUser, toggleBlockUser, resetUserPassword, exportUsers } from "../services/admin.service"

type User = {
  id: string
  nama: string
  email: string
  nomorTelepon: string | null
  role: string
  isBlocked: boolean
  blockedReason: string | null
  createdAt: Date | string
  fotoProfil: string | null
  _count: { pengaduan: number; laporanDarurat: number }
}

type ModalState =
  | { type: "delete"; user: User }
  | { type: "block"; user: User }
  | { type: "reset"; user: User }
  | { type: "result"; title: string; message: string; password?: string }
  | null

export default function UserManagementClient({ initialUsers }: { initialUsers: User[] }) {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [modal, setModal] = useState<ModalState>(null)
  const [blockReason, setBlockReason] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleDelete = async () => {
    if (modal?.type !== "delete") return
    setLoading(true)
    const result = await deleteUser(modal.user.id)
    setLoading(false)
    if (result.error) {
      setModal({ type: "result", title: "Gagal", message: result.error })
    } else {
      setUsers((prev) => prev.filter((u) => u.id !== modal.user.id))
      setModal({ type: "result", title: "Berhasil", message: `Pengguna ${modal.user.nama} telah dihapus.` })
    }
  }

  const handleBlock = async () => {
    if (modal?.type !== "block") return
    setLoading(true)
    const result = await toggleBlockUser(modal.user.id, blockReason || undefined)
    setLoading(false)
    if (result.error) {
      setModal({ type: "result", title: "Gagal", message: result.error })
    } else {
      const nowBlocked = result.isBlocked
      setUsers((prev) =>
        prev.map((u) =>
          u.id === modal.user.id
            ? { ...u, isBlocked: !!nowBlocked, blockedReason: nowBlocked ? blockReason || "Diblokir oleh admin" : null }
            : u
        )
      )
      setBlockReason("")
      setModal({
        type: "result",
        title: "Berhasil",
        message: nowBlocked
          ? `Pengguna ${modal.user.nama} telah diblokir.`
          : `Pengguna ${modal.user.nama} telah dibuka blokirnya.`,
      })
    }
  }

  const handleResetPassword = async () => {
    if (modal?.type !== "reset") return
    setLoading(true)
    const result = await resetUserPassword(modal.user.id)
    setLoading(false)
    if (result.error) {
      setModal({ type: "result", title: "Gagal", message: result.error })
    } else {
      setModal({
        type: "result",
        title: "Password Berhasil Direset",
        message: `Password baru untuk ${modal.user.nama}:`,
        password: result.newPassword,
      })
    }
  }

  const handleExport = async () => {
    setLoading(true)
    const result = await exportUsers()
    setLoading(false)
    if (result.error) {
      setModal({ type: "result", title: "Gagal", message: result.error })
      return
    }
    const blob = new Blob([result.csv!], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `pengguna_${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getRoleBadge = (role: string) => (
    role === "ADMIN"
      ? <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-purple-100 text-purple-800">Admin</span>
      : <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">User</span>
  )

  return (
    <>
      {/* Export Button */}
      <div className="flex justify-end">
        <button
          onClick={handleExport}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-semibold shadow transition-colors disabled:opacity-60"
        >
          <Download className="w-5 h-5" />
          Export CSV
        </button>
      </div>

      {/* Users List */}
      <div className="bg-white rounded-2xl border-2 border-gray-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Daftar Pengguna ({users.length})
          </h2>
        </div>

        <div className="p-6">
          {users.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 font-semibold">Belum ada pengguna terdaftar</p>
            </div>
          ) : (
            <div className="space-y-4">
              {users.map((user) => (
                <div
                  key={user.id}
                  className={`border-2 rounded-xl p-5 transition-all ${
                    user.isBlocked
                      ? "bg-red-50 border-red-200"
                      : "bg-gray-50 hover:bg-gray-100 border-gray-200 hover:shadow-md"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Avatar & Info */}
                    <div className="flex items-center gap-4 flex-1">
                      {user.fotoProfil ? (
                        <img
                          src={user.fotoProfil}
                          alt={user.nama}
                          className={`w-14 h-14 rounded-full object-cover flex-shrink-0 ${user.isBlocked ? "opacity-50" : ""}`}
                        />
                      ) : (
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0 ${user.isBlocked ? "bg-red-400" : "bg-gradient-to-br from-green-500 to-green-600"}`}>
                          {user.nama.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <p className="text-gray-900 font-bold truncate">{user.nama}</p>
                          {getRoleBadge(user.role)}
                          {user.isBlocked && (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700">
                              Diblokir
                            </span>
                          )}
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1.5 truncate">
                            <Mail className="w-4 h-4 flex-shrink-0" />
                            {user.email}
                          </span>
                          {user.nomorTelepon && (
                            <span className="flex items-center gap-1.5">
                              <Phone className="w-4 h-4 flex-shrink-0" />
                              {user.nomorTelepon}
                            </span>
                          )}
                        </div>
                        {user.isBlocked && user.blockedReason && (
                          <p className="text-sm text-red-600 mt-1 font-medium">Alasan: {user.blockedReason}</p>
                        )}
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border-2 border-gray-200">
                        <FileText className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Pengaduan</p>
                          <p className="font-bold text-gray-900">{user._count.pengaduan}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border-2 border-gray-200">
                        <AlertTriangle className="w-5 h-5 text-red-600" />
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Darurat</p>
                          <p className="font-bold text-gray-900">{user._count.laporanDarurat}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border-2 border-gray-200">
                        <Calendar className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-xs text-gray-500 font-medium">Bergabung</p>
                          <p className="font-semibold text-gray-900 text-sm">
                            {new Date(user.createdAt).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                          </p>
                        </div>
                      </div>

                      {/* Action buttons */}
                      {user.role !== "ADMIN" && (
                        <div className="flex items-center gap-2">
                          <button
                            title={user.isBlocked ? "Buka Blokir" : "Blokir User"}
                            onClick={() => { setBlockReason(""); setModal({ type: "block", user }) }}
                            className={`p-2.5 rounded-xl border-2 transition-colors ${
                              user.isBlocked
                                ? "bg-green-100 border-green-300 text-green-700 hover:bg-green-200"
                                : "bg-yellow-100 border-yellow-300 text-yellow-700 hover:bg-yellow-200"
                            }`}
                          >
                            {user.isBlocked ? <Unlock className="w-5 h-5" /> : <Lock className="w-5 h-5" />}
                          </button>
                          <button
                            title="Reset Password"
                            onClick={() => setModal({ type: "reset", user })}
                            className="p-2.5 rounded-xl border-2 bg-blue-100 border-blue-300 text-blue-700 hover:bg-blue-200 transition-colors"
                          >
                            <KeyRound className="w-5 h-5" />
                          </button>
                          <button
                            title="Hapus User"
                            onClick={() => setModal({ type: "delete", user })}
                            className="p-2.5 rounded-xl border-2 bg-red-100 border-red-300 text-red-700 hover:bg-red-200 transition-colors"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>

            {modal.type === "delete" && (
              <>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center">
                    <Trash2 className="w-7 h-7 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Hapus Pengguna</h3>
                    <p className="text-sm text-gray-500">Tindakan ini tidak dapat dibatalkan</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-6 font-medium">
                  Yakin ingin menghapus akun <span className="font-bold">{modal.user.nama}</span>? Semua data terkait akan ikut terhapus.
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setModal(null)} className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50">
                    Batal
                  </button>
                  <button onClick={handleDelete} disabled={loading} className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold disabled:opacity-60">
                    {loading ? "Menghapus..." : "Hapus"}
                  </button>
                </div>
              </>
            )}

            {modal.type === "block" && (
              <>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center ${modal.user.isBlocked ? "bg-green-100" : "bg-yellow-100"}`}>
                    {modal.user.isBlocked
                      ? <Unlock className="w-7 h-7 text-green-600" />
                      : <Lock className="w-7 h-7 text-yellow-600" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      {modal.user.isBlocked ? "Buka Blokir" : "Blokir"} Pengguna
                    </h3>
                    <p className="text-sm text-gray-500">{modal.user.nama}</p>
                  </div>
                </div>
                {!modal.user.isBlocked && (
                  <div className="mb-4">
                    <label className="text-sm font-semibold text-gray-700 block mb-2">Alasan blokir (opsional)</label>
                    <input
                      type="text"
                      value={blockReason}
                      onChange={(e) => setBlockReason(e.target.value)}
                      placeholder="Contoh: melanggar ketentuan penggunaan"
                      className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400"
                    />
                  </div>
                )}
                <p className="text-gray-700 mb-6 font-medium">
                  {modal.user.isBlocked
                    ? "Pengguna akan dapat login kembali setelah dibuka blokirnya."
                    : "Pengguna tidak akan bisa login selama diblokir."}
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setModal(null)} className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50">
                    Batal
                  </button>
                  <button onClick={handleBlock} disabled={loading}
                    className={`flex-1 px-4 py-3 text-white rounded-xl font-semibold disabled:opacity-60 ${modal.user.isBlocked ? "bg-green-600 hover:bg-green-700" : "bg-yellow-500 hover:bg-yellow-600"}`}
                  >
                    {loading ? "Memproses..." : modal.user.isBlocked ? "Buka Blokir" : "Blokir"}
                  </button>
                </div>
              </>
            )}

            {modal.type === "reset" && (
              <>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                    <KeyRound className="w-7 h-7 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Reset Password</h3>
                    <p className="text-sm text-gray-500">{modal.user.nama}</p>
                  </div>
                </div>
                <p className="text-gray-700 mb-6 font-medium">
                  Password baru akan digenerate secara otomatis. Pastikan Anda mencatat password baru sebelum menutup dialog ini.
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setModal(null)} className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50">
                    Batal
                  </button>
                  <button onClick={handleResetPassword} disabled={loading} className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold disabled:opacity-60">
                    {loading ? "Memproses..." : "Reset Password"}
                  </button>
                </div>
              </>
            )}

            {modal.type === "result" && (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-gray-900 text-lg">{modal.title}</h3>
                  <button onClick={() => setModal(null)} className="text-gray-400 hover:text-gray-600">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <p className="text-gray-700 mb-4 font-medium">{modal.message}</p>
                {modal.password && (
                  <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-4 py-3 mb-6">
                    <code className="flex-1 text-xl font-mono font-bold text-gray-900 tracking-wider">{modal.password}</code>
                    <button onClick={() => copyToClipboard(modal.password!)} className="text-gray-500 hover:text-green-600 transition-colors">
                      {copied ? <Check className="w-6 h-6 text-green-500" /> : <Copy className="w-6 h-6" />}
                    </button>
                  </div>
                )}
                <button onClick={() => setModal(null)} className="w-full px-4 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-semibold">
                  Tutup
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}