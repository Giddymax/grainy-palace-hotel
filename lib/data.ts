import { cacheLife, cacheTag } from "next/cache";
import { FALLBACK_ROOMS } from "@/lib/rooms";
import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Room } from "@/lib/types";

/**
 * All available rooms, ordered. Cached shared/public content.
 * Falls back to the bundled catalogue when Supabase is not configured.
 */
export async function getRooms(): Promise<Room[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("rooms");

  if (!isSupabaseConfigured) return FALLBACK_ROOMS;

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("available", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return FALLBACK_ROOMS;
  return data as Room[];
}

export async function getFeaturedRooms(): Promise<Room[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("rooms");

  const rooms = await getRooms();
  const featured = rooms.filter((r) => r.featured);
  return featured.length > 0 ? featured : rooms;
}

export async function getRoom(slug: string): Promise<Room | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("rooms");

  const rooms = await getRooms();
  return rooms.find((r) => r.slug === slug) ?? null;
}
