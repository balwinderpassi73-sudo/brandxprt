import { createServerClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { Button } from "@/components/ui/button"
import { LogOut, Shield } from "lucide-react"
import { CONTACT } from "@/lib/contact"
import { Input } from "@/components/ui/input"
import { isSupabaseConfigured } from "@/lib/supabase/server"

interface Booking {
  id: string
  business_name: string
  contact_name: string
  email: string
  phone: string
  business_type: string
  services: string[]
  budget_range: string
  timeline: string
  created_at: string
  status: string
}

async function unlock(formData: FormData) {
  "use server"
  const password = String(formData.get("password") || "")
  const expected = process.env.ADMIN_SIMPLE_PASSWORD || "ay08557"
  if (password === expected) {
    cookies().set("booking-access", "granted", {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 8, // 8 hours
    })
  }
  // Always reload the page to re-check access (no redirect to another route)
  redirect("/admin/bookings")
}

async function lockAccess() {
  "use server"
  cookies().set("booking-access", "", { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 0 })
  redirect("/admin/bookings")
}

export default async function AdminBookings() {
  const cookieStore = cookies()
  const hasAccess = cookieStore.get("booking-access")?.value === "granted"

  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <form action={unlock} className="w-full max-w-sm space-y-4 rounded-lg border p-6 bg-white shadow-sm">
          <h1 className="text-xl font-semibold text-gray-900 text-center">Enter Access Password</h1>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm text-gray-600">
              Password
            </label>
            <Input id="password" name="password" type="password" placeholder="••••••••" required />
            <p className="text-xs text-gray-500">
              Tip: You can override the default password by setting ADMIN_SIMPLE_PASSWORD in Project Settings.
            </p>
          </div>
          <Button type="submit" className="w-full">
            Continue
          </Button>
        </form>
      </div>
    )
  }

  const supabaseNotConfigured = !isSupabaseConfigured
  const supabase = createServerClient()
  let bookings: Booking[] = []

  try {
    if (!supabaseNotConfigured) {
      const { data, error } = await supabase
        .from("consultation_bookings")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error
      bookings = data || []
    }
  } catch (error) {
    console.error("Error fetching bookings:", error)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {supabaseNotConfigured ? (
          <div className="mb-6 rounded-md border border-yellow-300 bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
            Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Project
            Settings to enable bookings data.
          </div>
        ) : null}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="w-6 h-6 text-green-600" />
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            </div>
            <p className="text-gray-600">Secure consultation booking management</p>
          </div>
          <form action={lockAccess}>
            <Button type="submit" variant="outline" className="flex items-center space-x-2 bg-transparent">
              <LogOut className="w-4 h-4" />
              <span>Lock</span>
            </Button>
          </form>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No bookings yet</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{booking.business_name}</h3>
                    <p className="text-gray-600">{booking.business_type}</p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      New
                    </span>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(booking.created_at).toLocaleDateString()} at{" "}
                      {new Date(booking.created_at).toLocaleTimeString()}
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Contact Information</h4>
                    <p className="text-gray-600">👤 {booking.contact_name}</p>
                    <p className="text-gray-600">📧 {booking.email}</p>
                    <p className="text-gray-600">📱 {booking.phone}</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Project Details</h4>
                    <p className="text-gray-600">🛠️ {booking.services.join(", ")}</p>
                    <p className="text-gray-600">💰 {booking.budget_range}</p>
                    <p className="text-gray-600">⏰ {booking.timeline}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <a
                    href={`tel:${booking.phone}`}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    📞 Call Now
                  </a>
                  <a
                    href={`mailto:${booking.email}`}
                    className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                  >
                    📧 Email
                  </a>
                  <a
                    href={`${CONTACT.whatsappUrl}?text=Hi ${booking.contact_name}, regarding your consultation for ${booking.business_name}. We received your inquiry and would like to discuss your project.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
