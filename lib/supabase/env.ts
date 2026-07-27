/** Supabase environment configuration, resolved once. */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

/**
 * Whether Supabase credentials are present. When false, the site still runs
 * using the bundled fallback data (see lib/rooms.ts) and write actions return
 * a friendly "not connected yet" message instead of crashing.
 */
export const isSupabaseConfigured =
  SUPABASE_URL.length > 0 && SUPABASE_ANON_KEY.length > 0;
