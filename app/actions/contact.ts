"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { inquirySchema } from "@/lib/validation";
import { sendInquiryEmail } from "@/lib/email";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
};

export async function submitInquiry(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  const parsed = inquirySchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") ?? "",
    subject: formData.get("subject") ?? "",
    message: formData.get("message"),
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
  const emailData = {
    name: data.name,
    email: data.email,
    phone: data.phone ?? "",
    subject: data.subject ?? "",
    message: data.message,
  };

  if (!isSupabaseConfigured) {
    await sendInquiryEmail(emailData);
    return {
      status: "success",
      message:
        "Thank you for reaching out — we've received your message. (Connect Supabase to store enquiries live; see DEPLOYMENT.md.)",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("inquiries").insert(emailData);

  if (error) {
    return {
      status: "error",
      message: "We couldn't send that just now. Please email or call us directly.",
    };
  }

  revalidatePath("/admin/inquiries");
  await sendInquiryEmail(emailData);
  return {
    status: "success",
    message: "Thank you — your message is with our team. We usually reply within a day.",
  };
}
