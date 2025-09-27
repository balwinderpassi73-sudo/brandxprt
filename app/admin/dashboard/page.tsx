import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function AdminDashboardPage() {
  // Keep this page light; your bookings table and other heavy reads live in their own routes
  const tiles = [
    { title: "Bookings", href: "/admin/bookings", desc: "Review consultation bookings" },
    { title: "Users", href: "/admin/users", desc: "Manage user accounts & roles" },
    { title: "Settings", href: "/admin/settings", desc: "System settings & security" },
  ]

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {tiles.map((t) => (
        <Card key={t.title}>
          <CardHeader>
            <CardTitle>{t.title}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p className="mb-3">{t.desc}</p>
            <Link href={t.href} className="text-primary hover:underline font-medium" aria-label={`Go to ${t.title}`}>
              Open
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
