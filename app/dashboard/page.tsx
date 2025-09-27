"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DashboardChart } from "@/components/dashboard-chart"
import { createClient } from "@/lib/supabase/client"
import {
  Calendar,
  Phone,
  Mail,
  MessageSquare,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  BarChart3,
  Globe,
  Smartphone,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"

interface ConsultationBooking {
  id: string
  business_name: string
  contact_name: string
  email: string
  phone: string
  business_type: string
  services: string[]
  budget_range: string
  timeline: string
  status: string
  created_at: string
}

export default function DashboardPage() {
  const [bookings, setBookings] = useState<ConsultationBooking[]>([])
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    completed: 0,
    thisWeek: 0,
  })
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const supabase = createClient()

  const [unlocked, setUnlocked] = useState(false)
  const [pass, setPass] = useState("")
  const [passError, setPassError] = useState("")

  useEffect(() => {
    // read cookie to auto-unlock if previously granted
    try {
      const has = document.cookie
        .split("; ")
        .find((r) => r.startsWith("admin_gate="))
        ?.split("=")[1]
      if (has === "1") setUnlocked(true)
    } catch {}
  }, [])

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault()
    const expected = (process.env.NEXT_PUBLIC_ADMIN_SIMPLE_PASSWORD || "ay08557").toString()
    if (pass === expected) {
      // remember for 8 hours
      document.cookie = "admin_gate=1; max-age=28800; path=/; samesite=lax"
      setUnlocked(true)
      setPass("")
      setPassError("")
    } else {
      setPassError("Incorrect password. Please try again.")
    }
  }

  useEffect(() => {
    fetchBookings()

    const channel = supabase
      .channel("consultation_bookings")
      .on("postgres_changes", { event: "*", schema: "public", table: "consultation_bookings" }, () => {
        fetchBookings()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [unlocked])

  const checkAuth = async () => {
    return
  }

  const fetchBookings = async () => {
    if (!unlocked) return
    try {
      const { data, error } = await supabase
        .from("consultation_bookings")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error

      setBookings(data || [])

      const total = data?.length || 0
      const pending = data?.filter((b) => b.status === "pending").length || 0
      const completed = data?.filter((b) => b.status === "completed").length || 0
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      const thisWeek = data?.filter((b) => new Date(b.created_at) > weekAgo).length || 0

      setStats({ total, pending, completed, thisWeek })
    } catch (error) {
      console.error("Error fetching bookings:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateBookingStatus = async (id: string, status: string) => {
    try {
      const { error } = await supabase.from("consultation_bookings").update({ status }).eq("id", id)

      if (error) throw error
      fetchBookings()
    } catch (error) {
      console.error("Error updating booking:", error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      case "completed":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/auth/admin-login")
  }

  if (!unlocked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white px-6">
        <div className="w-full max-w-sm border border-gray-800/80 rounded-lg bg-gray-900/70 backdrop-blur p-6">
          <h1 className="text-xl font-semibold mb-2">Dashboard Access</h1>
          <p className="text-sm text-gray-400 mb-4">Enter the access password to view the dashboard.</p>
          <form onSubmit={handleUnlock} className="space-y-3">
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="Password"
              className="w-full rounded-md bg-gray-800 border border-gray-700 px-3 py-2 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Dashboard password"
            />
            {passError ? <p className="text-red-400 text-sm">{passError}</p> : null}
            <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700">
              Unlock
            </Button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Header */}
      <header className="border-b border-gray-700/50 bg-gray-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img src="/images/weltivation-logo.png" alt="brandxprt" className="h-8" />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-white">
                  brandxprt Dashboard
                </h1>
                <p className="text-gray-400 text-sm">Business Analytics & Consultation Management</p>
                {user && <p className="text-xs text-gray-500">Logged in as: {user.email}</p>}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/consultation">
                <Button className="bg-emerald-600 hover:bg-emerald-700">
                  <Calendar className="w-4 h-4 mr-2" />
                  New Booking
                </Button>
              </Link>
              <Button
                onClick={handleLogout}
                variant="outline"
                className="border-gray-600 text-gray-300 hover:bg-gray-800 bg-transparent"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Total Bookings</CardTitle>
              <Users className="h-4 w-4 text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.total}</div>
              <p className="text-xs text-gray-400">All time consultations</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Pending</CardTitle>
              <Clock className="h-4 w-4 text-yellow-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.pending}</div>
              <p className="text-xs text-gray-400">Awaiting response</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.completed}</div>
              <p className="text-xs text-gray-400">Successfully handled</p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-300">This Week</CardTitle>
              <TrendingUp className="h-4 w-4 text-emerald-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{stats.thisWeek}</div>
              <p className="text-xs text-gray-400">New this week</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Analytics Chart */}
          <div className="lg:col-span-1">
            <DashboardChart />
          </div>

          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2 text-emerald-400" />
                  Recent Consultation Bookings
                </CardTitle>
                <CardDescription className="text-gray-400">
                  Latest consultation requests and their status
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="text-center py-8 text-gray-400">Loading bookings...</div>
                ) : bookings.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">No bookings yet</div>
                ) : (
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {bookings.slice(0, 10).map((booking) => (
                      <div key={booking.id} className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/30">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="font-semibold text-white">{booking.business_name}</h4>
                            <p className="text-sm text-gray-300">{booking.contact_name}</p>
                            <p className="text-xs text-gray-400">{new Date(booking.created_at).toLocaleDateString()}</p>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>{booking.status}</Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                          <div>
                            <span className="text-gray-400">Type:</span>
                            <span className="text-white ml-2">{booking.business_type}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Budget:</span>
                            <span className="text-white ml-2">{booking.budget_range}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-green-600 text-green-400 hover:bg-green-600/20 bg-transparent"
                              onClick={() => window.open(`tel:+91${booking.phone}`)}
                            >
                              <Phone className="w-3 h-3 mr-1" />
                              Call
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-blue-600 text-blue-400 hover:bg-blue-600/20 bg-transparent"
                              onClick={() => window.open(`mailto:${booking.email}`)}
                            >
                              <Mail className="w-3 h-3 mr-1" />
                              Email
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-green-600 text-green-400 hover:bg-green-600/20 bg-transparent"
                              onClick={() =>
                                window.open(
                                  `https://wa.me/917527080501?text=Hi ${booking.contact_name}, regarding your consultation for ${booking.business_name}`,
                                )
                              }
                            >
                              <MessageSquare className="w-3 h-3 mr-1" />
                              WhatsApp
                            </Button>
                          </div>

                          {booking.status === "pending" && (
                            <Button
                              size="sm"
                              className="bg-emerald-600 hover:bg-emerald-700"
                              onClick={() => updateBookingStatus(booking.id, "completed")}
                            >
                              Mark Complete
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Service Analytics */}
        <div className="mt-8">
          <Card className="bg-gray-800/50 border-gray-700/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Globe className="w-5 h-5 mr-2 text-emerald-400" />
                Service Demand Analytics
              </CardTitle>
              <CardDescription className="text-gray-400">Most requested services and business types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-lg p-4 text-center">
                  <Globe className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <h4 className="font-semibold text-white">Business Websites</h4>
                  <p className="text-2xl font-bold text-blue-400">₹5K-6K</p>
                  <p className="text-xs text-gray-400">Most Popular</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-lg p-4 text-center">
                  <Smartphone className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <h4 className="font-semibold text-white">E-commerce</h4>
                  <p className="text-2xl font-bold text-purple-400">₹20K-30K</p>
                  <p className="text-xs text-gray-400">High Value</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-600/20 border border-emerald-500/30 rounded-lg p-4 text-center">
                  <Users className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                  <h4 className="font-semibold text-white">Startups</h4>
                  <p className="text-2xl font-bold text-emerald-400">45%</p>
                  <p className="text-xs text-gray-400">Primary Market</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border border-yellow-500/30 rounded-lg p-4 text-center">
                  <TrendingUp className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                  <h4 className="font-semibold text-white">Growth Rate</h4>
                  <p className="text-2xl font-bold text-yellow-400">+127%</p>
                  <p className="text-xs text-gray-400">This Quarter</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
