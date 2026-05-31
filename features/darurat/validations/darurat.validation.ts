import { z } from "zod"

export const daruratSchema = z.object({
  jenis: z.enum(["PENCURIAN", "KEBAKARAN", "KECELAKAAN", "KEKERASAN", "LAINNYA"]),
  deskripsi: z.string().optional(),
  latitude: z.number(),
  longitude: z.number(),
})

export type DaruratInput = z.infer<typeof daruratSchema>
