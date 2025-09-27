import { Button } from "@/components/ui/button"

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h2 className="text-lg font-semibold">Access Control</h2>
        <p className="text-sm text-muted-foreground">
          This admin area uses a shared password gate before access. The password comes from ADMIN_SIMPLE_PASSWORD (or
          NEXT_PUBLIC_ADMIN_SIMPLE_PASSWORD) and defaults to "ay08557".
        </p>
        <form
          action={async () => {
            "use server"
            const { cookies } = await import("next/headers")
            cookies().delete("admin_gate")
          }}
        >
          <Button variant="outline">Lock Admin Now</Button>
        </form>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-semibold">User Authentication</h2>
        <p className="text-sm text-muted-foreground">
          User accounts and passwords are handled securely by Supabase Auth (hashed storage). Roles are stored on each
          user via user_metadata.role and can be changed on the Users page.
        </p>
      </section>
    </div>
  )
}
