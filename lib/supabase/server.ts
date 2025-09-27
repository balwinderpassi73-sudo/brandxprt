import { createServerClient as createSupabaseServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { cache } from "react"
import { createClient as createSupabaseAdminClient } from "@supabase/supabase-js"

const SERVER_SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || ""
const SERVER_SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""

export const isSupabaseConfigured = SERVER_SUPABASE_URL.length > 0 && SERVER_SUPABASE_ANON_KEY.length > 0

function createDummyServerClient() {
  const chainResult = async () => ({ data: [], error: null })

  return {
    auth: {
      getUser: () => Promise.resolve({ data: { user: null }, error: null }),
      getSession: () => Promise.resolve({ data: { session: null }, error: null }),
      signOut: () => Promise.resolve({ error: null }),
    },
    from: () => ({
      // allow chaining supabase.from(...).select("*").order(...)
      select: (_cols?: string) => ({
        order: chainResult,
      }),
      // also allow calling .order(...) directly before .select
      order: chainResult,
      // allow updates: .update({...}).eq("id", id)
      update: (_patch?: any) => ({
        eq: async (_col?: string, _val?: any) => ({ error: null }),
      }),
    }),
  } as any
}

const createServerClientCached = cache(() => {
  const cookieStore = cookies()
  if (!isSupabaseConfigured) {
    console.warn("[Supabase] Server env not set. Using dummy server client.")
    return createDummyServerClient()
  }
  try {
    return createSupabaseServerClient(SERVER_SUPABASE_URL, SERVER_SUPABASE_ANON_KEY, {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        set(name: string, value: string, options: any) {
          cookieStore.set({ name, value, ...options })
        },
        remove(name: string, options: any) {
          cookieStore.set({ name, value: "", ...options, maxAge: 0 })
        },
      },
    })
  } catch (e) {
    console.warn("[Supabase] Failed to create server client, falling back to dummy:", (e as Error)?.message)
    return createDummyServerClient()
  }
})

export { createServerClientCached as createServerClient }

export const createClient = createServerClientCached

const ADMIN_SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
const ADMIN_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

export const isSupabaseAdminConfigured = Boolean(ADMIN_SUPABASE_URL && ADMIN_SERVICE_KEY)

export const supabaseAdmin = isSupabaseAdminConfigured
  ? createSupabaseAdminClient(ADMIN_SUPABASE_URL as string, ADMIN_SERVICE_KEY as string)
  : (undefined as any)
