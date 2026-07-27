import { z } from "zod";

export const bookingSchema = z
  .object({
    roomSlug: z.string().min(1, "Please choose a room."),
    guest_name: z.string().trim().min(2, "Please enter your name.").max(120),
    guest_email: z.email("Enter a valid email address.").max(160),
    guest_phone: z
      .string()
      .trim()
      .min(6, "Enter a phone number we can reach you on.")
      .max(40),
    check_in: z.string().min(1, "Choose a check-in date."),
    check_out: z.string().min(1, "Choose a check-out date."),
    guests: z.coerce
      .number()
      .int()
      .min(1, "At least one guest.")
      .max(10, "For larger groups, please call us."),
    message: z.string().trim().max(1000).optional().default(""),
  })
  .refine((v) => new Date(v.check_out) > new Date(v.check_in), {
    message: "Check-out must be after check-in.",
    path: ["check_out"],
  });

export type BookingInput = z.infer<typeof bookingSchema>;

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.email("Enter a valid email address.").max(160),
  phone: z.string().trim().max(40).optional().default(""),
  subject: z.string().trim().max(160).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (10+ characters).")
    .max(2000),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
