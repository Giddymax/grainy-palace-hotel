import "server-only";
import { Resend } from "resend";
import { site } from "@/lib/site";
import { BookingGuestEmail, type BookingEmailData } from "@/emails/booking-guest";
import { BookingAdminEmail } from "@/emails/booking-admin";
import { InquiryAdminEmail, type InquiryEmailData } from "@/emails/inquiry-admin";

const apiKey = process.env.RESEND_API_KEY ?? "";
export const isEmailConfigured = apiKey.length > 0;

const resend = isEmailConfigured ? new Resend(apiKey) : null;

// A verified sender in your Resend account. Falls back to Resend's shared
// test sender (only delivers to your own account email) until you set one.
const FROM =
  process.env.RESEND_FROM ?? "Grainy Palace Hotel <onboarding@resend.dev>";
// Where staff notifications go.
const NOTIFY = process.env.HOTEL_NOTIFY_EMAIL ?? site.email;

type SendOpts = {
  to: string | string[];
  subject: string;
  react: React.ReactNode;
  replyTo?: string;
};

async function send({ to, subject, react, replyTo }: SendOpts) {
  if (!resend) return;
  try {
    const { error } = await resend.emails.send({
      from: FROM,
      to,
      subject,
      react,
      replyTo,
    });
    if (error) console.error("[email] send failed:", error);
  } catch (err) {
    // Never let email delivery break the booking/enquiry flow.
    console.error("[email] send threw:", err);
  }
}

/** Guest confirmation + reception alert for a new booking request. */
export async function sendBookingEmails(data: BookingEmailData) {
  if (!resend) return;
  await Promise.allSettled([
    send({
      to: data.guestEmail,
      subject: "We've received your request — Grainy Palace Hotel",
      react: BookingGuestEmail(data),
      replyTo: NOTIFY,
    }),
    send({
      to: NOTIFY,
      subject: `New booking: ${data.roomName} — ${data.guestName}`,
      react: BookingAdminEmail(data),
      replyTo: data.guestEmail,
    }),
  ]);
}

/** Reception alert for a new contact enquiry. */
export async function sendInquiryEmail(data: InquiryEmailData) {
  if (!resend) return;
  await send({
    to: NOTIFY,
    subject: `New enquiry${data.subject ? `: ${data.subject}` : ""} — ${data.name}`,
    react: InquiryAdminEmail(data),
    replyTo: data.email,
  });
}
