// admin-users: lets an Ignivance admin create staff logins and reset their passwords.
// Public sign-up is switched off, so this is the only way new accounts are made from the app.
// Callers must be signed in; the function then checks they are an active admin.

import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const ROLES = ["admin", "employee", "intern"];
const json = (body: unknown, status = 200) => Response.json(body, { status });

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    if (req.method !== "POST") return json({ error: "Use POST" }, 405);

    // Is the caller an active admin? (RLS-scoped client acting as the caller.)
    const { data: isAdmin, error: adminErr } = await ctx.supabase.rpc("is_admin");
    if (adminErr || !isAdmin) return json({ error: "Only admins can manage logins" }, 403);

    let body: Record<string, string>;
    try {
      body = await req.json();
    } catch {
      return json({ error: "Invalid JSON" }, 400);
    }
    const { action } = body;
    const password = String(body.password ?? "");
    if (password.length < 10) return json({ error: "Password must be at least 10 characters" }, 400);

    if (action === "create") {
      const email = String(body.email ?? "").trim().toLowerCase();
      const role = ROLES.includes(body.role) ? body.role : "intern";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ error: "Enter a valid email" }, 400);

      // The sign-up gate and profile trigger read the role and name from this invite row.
      const { error: invErr } = await ctx.supabaseAdmin
        .from("team_invites")
        .upsert({ email, role, full_name: body.full_name || null });
      if (invErr) return json({ error: invErr.message }, 400);

      const { data, error } = await ctx.supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: body.full_name || null },
      });
      if (error) return json({ error: error.message }, 400);
      return json({ id: data.user?.id, email });
    }

    if (action === "reset") {
      const userId = String(body.user_id ?? "");
      if (!userId) return json({ error: "Missing user" }, 400);
      if (userId === ctx.userClaims?.id) return json({ error: "Change your own password from your profile page" }, 400);
      const { error } = await ctx.supabaseAdmin.auth.admin.updateUserById(userId, { password });
      if (error) return json({ error: error.message }, 400);
      return json({ ok: true });
    }

    return json({ error: "Unknown action" }, 400);
  }),
};
