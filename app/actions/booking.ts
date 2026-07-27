"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getRoom } from "@/lib/data";
import { bookingSchema } from "@/lib/validation";
import { formatCedis, formatDateLong, nightsBetween } from "@/lib/utils";
import { sendBookingEmails } from "@/lib/email";
import type { BookingEmailData } from "@/emails/booking-guest";

export type BookingState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
};

export async function submitBooking(
  _prev: BookingState,
  formData: FormData
): Promise<BookingState> {
  const parsed = bookingSchema.safeParse({
    roomSlug: formData.get("roomSlug"),
    guest_name: formData.get("guest_name"),
    guest_email: formData.get("guest_email"),
    guest_phone: formData.get("guest_phone"),
    check_in: formData.get("check_in"),
    check_out: formData.get("check_out"),
    guests: formData.get("guests"),
    message: formData.get("message") ?? "",
  });

  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return { status: "error", message: "Please check the details below.", errors };
  }

  const data = parsed.data;

  // Authoritative pricing from the server — never trust a client total.
  const room = await getRoom(data.roomSlug);
  if (!room) {
    return { status: "error", message: "That room could not be found." };
  }

  const nights = nightsBetween(data.check_in, data.check_out);
  if (nights < 1) {
    return {
      status: "error",
      message: "Please choose valid dates.",
      errors: { check_out: "Check-out must be after check-in." },
    };
  }
  if (data.guests > room.capacity) {
    return {
      status: "error",
      message: `The ${room.name} sleeps up to ${room.capacity} guests.`,
      errors: { guests: `Maximum ${room.capacity} guests for this room.` },
    };
  }

  const total_cents = nights * room.price_cents;

  const emailData: BookingEmailData = {
    guestName: data.guest_name,
    guestEmail: data.guest_email,
    guestPhone: data.guest_phone,
    roomName: room.name,
    checkIn: formatDateLong(data.check_in),
    checkOut: formatDateLong(data.check_out),
    nights,
    guests: data.guests,
    total: formatCedis(total_cents),
    message: data.message ?? "",
  };

  if (!isSupabaseConfigured) {
    // Backend not connected — still send emails if Resend is set up.
    await sendBookingEmails(emailData);
    return {
      status: "success",
      message:
        "Thank you — your request has been received. (Connect Supabase to store bookings live; see DEPLOYMENT.md.)",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("bookings").insert({
    room_id: room.id.startsWith("seed-") ? null : room.id,
    room_name: room.name,
    guest_name: data.guest_name,
    guest_email: data.guest_email,
    guest_phone: data.guest_phone,
    check_in: data.check_in,
    check_out: data.check_out,
    guests: data.guests,
    nights,
    total_cents,
    message: data.message ?? "",
  });

  if (error) {
    return {
      status: "error",
      message: "Something went wrong saving your request. Please call us and we'll sort it.",
    };
  }

  revalidatePath("/admin/bookings");
  await sendBookingEmails(emailData);
  return {
    status: "success",
    message:
      "Thank you — your reservation request is in. Our reception will confirm by email within a few hours.",
  };
}
