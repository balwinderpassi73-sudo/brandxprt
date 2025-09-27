"use client"

import type React from "react"

import Link from "next/link"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const pathname = usePathname()
  const active = pathname === href
  return (
    <Link
      href={href}
      className={cn(
        "px-3 py-2 rounded-md text-sm font-medium",
        active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted",
      )}
    >
      {children}
    </Link>
  )
}

export default function AdminNav() {
  return (
    <nav className="w-full border-b bg-background">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center gap-2">
        <Link href="/admin/dashboard" className="font-semibold">
          Admin
        </Link>
        <div className="flex-1" />
        <div className="flex items-center gap-1">
          <NavLink href="/admin/dashboard">Dashboard</NavLink>
          <NavLink href="/admin/users">Users</NavLink>
          <NavLink href="/admin/settings">Settings</NavLink>
          <NavLink href="/admin/bookings">Bookings</NavLink>
        </div>
      </div>
    </nav>
  )
}
