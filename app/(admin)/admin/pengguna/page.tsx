import { getAllUsers } from "@/features/admin/services/admin.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users, FileText, AlertTriangle } from "lucide-react"

export default async function AdminPenggunaPage() {
  const result = await getAllUsers()

  if (result.error) {
    return <div className="text-red-600">{result.error}</div>
  }

  const users = result.success ? result.users : []

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "ADMIN":
        return <Badge className="bg-purple-50 text-purple-700 border-purple-200">Admin</Badge>
      case "USER":
        return <Badge className="bg-blue-50 text-blue-700 border-blue-200">User</Badge>
      default:
        return <Badge>{role}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Pengguna</h1>
        <p className="text-gray-600 mt-1">Kelola semua akun pengguna</p>
      </div>

      <Card className="shadow-lg border-gray-200">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-900">Daftar Pengguna</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Nomor Telepon</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Pengaduan</TableHead>
                <TableHead>Darurat</TableHead>
                <TableHead>Tanggal Daftar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                    Belum ada pengguna
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user: any) => (
                  <TableRow key={user.id} className="hover:bg-gray-50">
                    <TableCell className="font-medium">{user.nama}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.nomorTelepon || "-"}</TableCell>
                    <TableCell>{getRoleBadge(user.role)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <FileText className="w-4 h-4 text-gray-500" />
                        {user._count.pengaduan}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <AlertTriangle className="w-4 h-4 text-gray-500" />
                        {user._count.laporanDarurat}
                      </div>
                    </TableCell>
                    <TableCell>
                      {new Date(user.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
