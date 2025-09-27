import type { ReactNode } from "react"
import AdminGate from "@/components/admin-gate"
import AdminNav from "@/components/admin-nav" // client component is fine inside a server component

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <AdminGate>
      <AdminNav />
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </AdminGate>
  )
}
