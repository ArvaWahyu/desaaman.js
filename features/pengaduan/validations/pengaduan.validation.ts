import { z } from "zod"

export const buatPengaduanSchema = z.object({
  kategoriId: z.string().min(1, "Kategori wajib dipilih"),
  judul: z.string().min(5, "Judul minimal 5 karakter"),
  deskripsi: z.string().min(10, "Deskripsi minimal 10 karakter"),
  lokasi: z.string().optional(),
})

export type BuatPengaduanInput = z.infer<typeof buatPengaduanSchema>
