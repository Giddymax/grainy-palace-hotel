import { createClient } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/supabase/env";

/**
 * Cookie-less anon client for reading PUBLIC content (rooms).
 * Safe to call inside `"use cache"` functions because it never touches
 * cookies or per-request state. RLS still applies (anon role).
 */
export function createPublicClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
