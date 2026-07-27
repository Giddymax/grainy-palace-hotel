"use client";

import { useActionState, useEffect } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { submitInquiry, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initial: ContactState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitInquiry, initial);

  useEffect(() => {
    if (state.status === "success") toast.success("Message sent");
    if (state.status === "error" && !state.errors)
      toast.error(state.message ?? "Something went wrong");
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="border border-line bg-accent-tint p-8">
        <CheckCircle2 className="size-9 text-accent" />
        <h3 className="mt-4 font-display text-xl font-semibold">Message sent</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{state.message}</p>
      </div>
    );
  }

  const err = (k: string) => state.errors?.[k];

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" required placeholder="Your name" />
          {err("name") ? (
            <p className="mt-1 text-xs text-red-700">{err("name")}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required placeholder="you@email.com" />
          {err("email") ? (
            <p className="mt-1 text-xs text-red-700">{err("email")}</p>
          ) : null}
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Phone (optional)</Label>
          <Input id="phone" name="phone" type="tel" placeholder="+233 …" />
        </div>
        <div>
          <Label htmlFor="subject">Subject (optional)</Label>
          <Input id="subject" name="subject" placeholder="Reservations, events, press…" />
        </div>
      </div>
      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          required
          placeholder="How can we help?"
          className="min-h-36"
        />
        {err("message") ? (
          <p className="mt-1 text-xs text-red-700">{err("message")}</p>
        ) : null}
      </div>
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send message <Send className="size-4" />
          </>
        )}
      </Button>
    </form>
  );
}
