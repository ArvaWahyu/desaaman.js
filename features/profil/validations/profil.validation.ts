import { z } from "zod"

export const profilSchema = z.object({
  nama: z.string().min(3, "Nama minimal 3 karakter"),
  nomorTelepon: z.string().optional(),
  alamat: z.string().optional(),
})

export type ProfilInput = z.infer<typeof profilSchema>
