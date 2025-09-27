"use client"

import { useMemo } from "react"
import { useRouter } from "next/navigation"
import { createBrowserClient } from "@supabase/ssr"
import { Button } from "@/components/ui/button"

export function SignOutButton() {
  const router = useRouter()
  const supabase = useMemo(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !anon) return null
    return createBrowserClient(url, anon)
  }, [])

  async function onSignOut() {
    if (!supabase) return
    await supabase.auth.signOut()
    router.push("/auth/admin-login")
    router.refresh()
  }

  return (
    <Button variant="outline" size="sm" onClick={onSignOut}>
      Sign out
    </Button>
  )
}
