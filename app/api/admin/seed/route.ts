import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export async function POST(req: Request) {
  try {
    const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    const seedSecret = process.env.SEED_SECRET

    let body: any = {}
    try {
      const raw = await req.text()
      body = raw ? JSON.parse(raw) : {}
    } catch {
      body = {}
    }

    const headerSecret = req.headers.get("x-seed-secret")
    if (!seedSecret || !headerSecret || seedSecret !== headerSecret) {
      console.log("[v0] Seed blocked: invalid or missing x-seed-secret.")
      return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 })
    }

    const adminEmail = (typeof body?.adminEmail === "string" && body.adminEmail.trim()) || process.env.ADMIN_EMAIL
    const adminPassword =
      (typeof body?.adminPassword === "string" && body.adminPassword) || process.env.ADMIN_PASSWORD

    if (!adminEmail || !adminPassword) {
      console.log("[v0] ADMIN_EMAIL or ADMIN_PASSWORD not set (body or env).")
      return NextResponse.json(
        {
          ok: false,
          error:
            "Provide adminEmail/adminPassword in JSON body or set ADMIN_EMAIL and ADMIN_PASSWORD in Project Settings.",
        },
        { status: 400 },
      )
    }

    const supabase = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })

    let created = false
    let userId: string | undefined

    const createRes = await supabase.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,
      user_metadata: { role: "admin", brand: "brandxprt" },
    })

    if (createRes.error) {
      const msg = createRes.error.message?.toLowerCase() || ""
      console.log("[v0] createUser error:", createRes.error.message)

      if (msg.includes("already registered") || msg.includes("exists")) {
        const list = await supabase.auth.admin.listUsers()
        if (list.error) {
          return NextResponse.json(
            {
              ok: false,
              step: "listUsers",
              error: list.error.message,
            },
            { status: 500 },
          )
        }
        const existing = list.data.users.find((u) => u.email === adminEmail)
        if (!existing) {
          return NextResponse.json(
            {
              ok: false,
              error: "User appears to exist but could not be found via listUsers().",
            },
            { status: 500 },
          )
        }
        userId = existing.id
        const update = await supabase.auth.admin.updateUserById(userId, {
          password: adminPassword,
          user_metadata: { ...(existing.user_metadata || {}), role: "admin", brand: "brandxprt" },
        })
        if (update.error) {
          return NextResponse.json({ ok: false, step: "updateUserById", error: update.error.message }, { status: 500 })
        }
      } else {
        return NextResponse.json({ ok: false, step: "createUser", error: createRes.error.message }, { status: 500 })
      }
    } else {
      created = true
      userId = createRes.data.user?.id
    }

    return NextResponse.json(
      {
        ok: true,
        created,
        userId: userId || null,
        email: adminEmail,
        message: created ? "Admin user created and confirmed." : "Admin user updated (password/metadata).",
      },
      { status: 200 },
    )
  } catch (err: any) {
    console.log("[v0] seed-admin fatal error:", err?.message || err)
    return NextResponse.json({ ok: false, error: err?.message || "Unknown error" }, { status: 500 })
  }
}
