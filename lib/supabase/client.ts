import { createBrowserClient } from "@supabase/ssr"

// Check if Supabase environment variables are available
export const isSupabaseConfigured =
  typeof process.env.NEXT_PUBLIC_SUPABASE_URL === "string" &&
  process.env.NEXT_PUBLIC_SUPABASE_URL.length > 0 &&
  typeof process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY === "string" &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.length > 0

// Minimal mock client that safely no-ops when Supabase isn't configured.
// Covers the methods used in the app: from().select().order(), from().update().eq(), auth.signOut(),
// realtime channel subscribe/unsubscribe.
function createMockClient() {
  const mockChannel = {
    on: () => mockChannel,
    subscribe: () => mockChannel,
  }

  return {
    from: () => ({
      // allow chaining .select(...).order(...)
      select: () => ({
        order: async () => ({ data: [], error: null }),
      }),
      // allow calling .order(...) directly in case it's used that way
      order: async () => ({ data: [], error: null }),
      // allow updates: .update({...}).eq("id", id)
      update: () => ({
        eq: async () => ({ error: null }),
      }),
    }),
    auth: {
      signOut: async () => ({ error: null }),
    },
    channel: () => mockChannel,
    removeChannel: () => true,
  } as any
}

// Create a client only when configured; otherwise return a mock.
// This prevents the "env variables required" error at import/preview time.
export const createClient = () => {
  if (!isSupabaseConfigured) {
    if (typeof window !== "undefined") {
      console.warn(
        "[Supabase] NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY not set. Using mock client (no-ops).",
      )
    }
    return createMockClient()
  }
  try {
    return createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL as string,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string,
    )
  } catch (e) {
    console.warn("[Supabase] Failed to create browser client, falling back to mock:", (e as Error)?.message)
    return createMockClient()
  }
}

// Keep a singleton export for places that import { supabase }, but make it safe.
export const supabase = createClient()
