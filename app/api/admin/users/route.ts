import { type NextRequest, NextResponse } from "next/server"
import { getSupabaseAdmin } from "@/lib/supabase/admin"

function isGateOpen(req: NextRequest) {
  const cookie = req.cookies.get("admin_gate")?.value
  return cookie === "1"
}

export async function GET(req: NextRequest) {
  if (!isGateOpen(req)) {
    return new NextResponse("Unauthorized", { status: 401 })
  }
  const admin = getSupabaseAdmin()
  if (!admin) {
    return new NextResponse("Server not configured for admin API", { status: 500 })
  }
  // List first 100 users; adjust as needed
  const { data, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 100 })
  if (error) {
    return new NextResponse(error.message || "Failed to list users", { status: 500 })
  }
  const users = (data?.users || []).map((u) => ({
    id: u.id,
    email: u.email,
    role: (u.user_metadata as any)?.role || null,
    last_sign_in_at: u.last_sign_in_at || null,
  }))
  return NextResponse.json({ users })
}

export async function PATCH(req: NextRequest) {
  if (!isGateOpen(req)) {
    return new NextResponse("Unauthorized", { status: 401 })
  }
  const body = await req.json().catch(() => ({}))
  const { userId, role } = body || {}
  if (!userId || !["admin", "staff", "viewer"].includes(role)) {
    return new NextResponse("Invalid payload", { status: 400 })
  }
  const admin = getSupabaseAdmin()
  if (!admin) {
    return new NextResponse("Server not configured for admin API", { status: 500 })
  }
  const { data, error } = await admin.auth.admin.updateUserById(userId, {
    user_metadata: { role },
  })
  if (error) {
    return new NextResponse(error.message || "Failed to update role", { status: 500 })
  }
  return NextResponse.json({
    id: data.user?.id,
    email: data.user?.email,
    role: (data.user?.user_metadata as any)?.role || null,
  })
}
