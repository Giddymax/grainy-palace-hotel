"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getAdminContext } from "@/lib/supabase/auth";

async function requireAdmin() {
  const ctx = await getAdminContext();
  if (!ctx.authed) throw new Error("Not authenticated");
  return ctx;
}

export async function updateBookingStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  if (!["pending", "confirmed", "cancelled"].includes(status)) return;

  const supabase = await createClient();
  await supabase.from("bookings").update({ status }).eq("id", id);
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function deleteBooking(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const supabase = await createClient();
  await supabase.from("bookings").delete().eq("id", id);
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function updateInquiryStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  if (!["new", "read", "archived"].includes(status)) return;

  const supabase = await createClient();
  await supabase.from("inquiries").update({ status }).eq("id", id);
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
}

export async function deleteInquiry(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const supabase = await createClient();
  await supabase.from("inquiries").delete().eq("id", id);
  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
}

export async function saveRoom(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const priceCedis = Number(formData.get("price"));
  const available = formData.get("available") === "on";
  const featured = formData.get("featured") === "on";

  if (!Number.isFinite(priceCedis) || priceCedis < 0) return;

  const supabase = await createClient();
  await supabase
    .from("rooms")
    .update({
      price_cents: Math.round(priceCedis * 100),
      available,
      featured,
    })
    .eq("id", id);

  revalidatePath("/admin/rooms");
  revalidatePath("/rooms");
  revalidatePath("/");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
