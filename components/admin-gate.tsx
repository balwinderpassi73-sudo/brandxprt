"use server"

import type React from "react"
import { cookies } from "next/headers"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Props = {
  children: React.ReactNode
  path?: string
}

const COOKIE_NAME = "admin_gate"
const MAX_AGE_SECONDS = 60 * 60 * 8 // 8 hours

async function unlock(prevState: any, formData: FormData) {
  const passwordInput = (formData.get("password") as string)?.trim()
  const expected = process.env.ADMIN_SIMPLE_PASSWORD || process.env.NEXT_PUBLIC_ADMIN_SIMPLE_PASSWORD || "ay08557"

  if (passwordInput && passwordInput === expected) {
    cookies().set(COOKIE_NAME, "1", {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: MAX_AGE_SECONDS,
    })
    return { ok: true }
  }
  return { ok: false, error: "Invalid password" }
}

async function lock() {
  cookies().delete(COOKIE_NAME)
  return { ok: true }
}

export default async function AdminGate({ children, path = "/admin" }: Props) {
  const hasGate = cookies().get(COOKIE_NAME)?.value === "1"

  if (!hasGate) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <form action={unlock} className="w-full max-w-sm space-y-4">
          <div>
            <h1 className="text-xl font-semibold text-center">Admin Access</h1>
            <p className="text-sm text-muted-foreground text-center">Enter the admin password to continue</p>
          </div>
          <Input name="password" type="password" placeholder="Enter password" aria-label="Admin password" />
          <Button type="submit" className="w-full">
            Unlock
          </Button>
          <p className="text-xs text-center text-muted-foreground">Access is remembered for 8 hours on this device.</p>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <form action={lock} className="p-2 text-right">
        <Button variant="outline" size="sm" aria-label="Lock admin">
          Lock
        </Button>
      </form>
      {children}
    </div>
  )
}
