import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type AdminContext = {
  configured: boolean;
  authed: boolean;
  isAdmin: boolean;
  email: string | null;
};

/**
 * Verified admin context for server components and actions.
 * Uses getClaims() (verifies the JWT) rather than trusting getSession().
 */
export async function getAdminContext(): Promise<AdminContext> {
  if (!isSupabaseConfigured) {
    return { configured: false, authed: false, isAdmin: false, email: null };
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  if (!claims) {
    return { configured: true, authed: false, isAdmin: false, email: null };
  }

  const email = (claims.email as string | undefined) ?? null;
  const userId = claims.sub as string | undefined;

  let isAdmin = false;
  if (userId) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();
    isAdmin = profile?.role === "admin";
  }

  return { configured: true, authed: true, isAdmin, email };
}
