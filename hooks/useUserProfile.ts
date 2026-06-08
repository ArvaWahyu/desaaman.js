"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"

export interface UserProfile {
  id: string
  email: string
  nama: string
  nomorTelepon?: string | null
  alamat?: string | null
  fotoProfil?: string | null
}

export function useUserProfile() {
  const { data: session, update } = useSession()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/profil")
        if (res.ok) {
          const data = await res.json()
          if (data.success) {
            setProfile(data.user)
          }
        }
      } catch {
        // Silently fail
      } finally {
        setLoading(false)
      }
    }

    if (session?.user) {
      fetchProfile()
    }
  }, [session])

  const refreshProfile = async () => {
    try {
      const res = await fetch("/api/profil")
      if (res.ok) {
        const data = await res.json()
        if (data.success) {
          setProfile(data.user)
          if (data.user.fotoProfil !== session?.user?.image) {
            await update({ image: data.user.fotoProfil })
          }
        }
      }
    } catch {
      // Silently fail
    }
  }

  return { profile, loading, refreshProfile }
}