"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Props = {
  action: (formData: FormData) => void | Promise<void>
  title?: string
  hint?: string
}

export default function PasswordForm({ action, title = "Enter Access Password", hint }: Props) {
  const [show, setShow] = useState(false)

  return (
    <div className="min-h-[60vh] w-full flex items-center justify-center">
      <form action={action} className="w-full max-w-sm space-y-4 rounded-lg border p-6 bg-background">
        <h1 className="text-xl font-semibold text-center">{title}</h1>
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm text-muted-foreground">
            Password
          </label>
          <div className="flex items-center gap-2">
            <Input
              id="password"
              name="password"
              type={show ? "text" : "password"}
              placeholder="••••••••"
              required
              aria-required="true"
            />
            <Button type="button" variant="outline" onClick={() => setShow((s) => !s)} aria-pressed={show}>
              {show ? "Hide" : "Show"}
            </Button>
          </div>
          {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
        </div>
        <Button type="submit" className="w-full">
          Continue
        </Button>
      </form>
    </div>
  )
}
