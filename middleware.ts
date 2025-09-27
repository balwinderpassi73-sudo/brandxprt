import { NextResponse, type NextRequest } from "next/server"
import { createServerClient } from "@supabase/ssr"

export async function middleware(request: NextRequest) {
  const res = NextResponse.next()
  return res

  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
  const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  const hasSupabaseEnv = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)
  const url = new URL(request.url)
  const code = url.searchParams.get("code")

  // If env is missing, skip all Supabase logic to avoid runtime errors on public routes.
  if (!hasSupabaseEnv) {
    return res
  }

  const supabase = createServerClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value
      },
      set(name: string, value: string, options: any) {
        res.cookies.set({ name, value, ...options })
      },
      remove(name: string, options: any) {
        res.cookies.set({ name, value: "", ...options })
      },
    },
  })

  // Handle auth callback
  if (code) {
    try {
      await supabase.auth.exchangeCodeForSession(code)
      return NextResponse.redirect(new URL("/admin/bookings", request.url))
    } catch (e) {
      // If exchange fails, continue without crashing
      return NextResponse.redirect(new URL("/auth/admin-login", request.url))
    }
  }

  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin")
  const isDashboardRoute = request.nextUrl.pathname.startsWith("/dashboard")

  if (isAdminRoute || isDashboardRoute) {
    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!session) {
      return NextResponse.redirect(new URL("/auth/admin-login", request.url))
    }
  }

  return res
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
