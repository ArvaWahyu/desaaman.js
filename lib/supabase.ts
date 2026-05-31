import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function uploadFoto(file: File, userId: string) {
  const fileExt = file.name.split(".").pop()
  const fileName = `${userId}/${Date.now()}.${fileExt}`
  const filePath = `pengaduan/${fileName}`

  const { data, error } = await supabase.storage
    .from("pengaduan")
    .upload(filePath, file)

  if (error) {
    throw new Error(`Gagal upload foto: ${error.message}`)
  }

  const { data: { publicUrl } } = supabase.storage
    .from("pengaduan")
    .getPublicUrl(filePath)

  return publicUrl
}
