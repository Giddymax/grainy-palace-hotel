"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { submitBooking, type BookingState } from "@/app/actions/booking";
import { formatCedis, nightsBetween } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Select } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initial: BookingState = { status: "idle" };

export function BookingForm({
  roomSlug,
  priceCents,
  capacity,
}: {
  roomSlug: string;
  priceCents: number;
  capacity: number;
}) {
  const [state, formAction, pending] = useActionState(submitBooking, initial);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [today, setToday] = useState("");

  // Read the clock only after mount so the form stays in the static shell.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  const nights = useMemo(
    () => (checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0),
    [checkIn, checkOut]
  );
  const total = nights * priceCents;

  useEffect(() => {
    if (state.status === "success") toast.success("Reservation request sent");
    if (state.status === "error" && !state.errors)
      toast.error(state.message ?? "Something went wrong");
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="border border-line bg-accent-tint p-8 text-center">
        <CheckCircle2 className="mx-auto size-9 text-accent" />
        <h3 className="mt-4 font-display text-xl font-semibold">Request received</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{state.message}</p>
      </div>
    );
  }

  const err = (k: string) => state.errors?.[k];

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="roomSlug" value={roomSlug} />

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="check_in">Check in</Label>
          <Input
            id="check_in"
            name="check_in"
            type="date"
            required
            min={today || undefined}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="check_out">Check out</Label>
          <Input
            id="check_out"
            name="check_out"
            type="date"
            required
            min={checkIn || today || undefined}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
          {err("check_out") ? (
            <p className="mt-1 text-xs text-red-700">{err("check_out")}</p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="guests">Guests</Label>
        <Select id="guests" name="guests" defaultValue="2">
          {Array.from({ length: capacity }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n} {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </Select>
      </div>

      <div className="border-t border-line pt-4">
        <div>
          <Label htmlFor="guest_name">Full name</Label>
          <Input id="guest_name" name="guest_name" required placeholder="Ama Mensah" />
          {err("guest_name") ? (
            <p className="mt-1 text-xs text-red-700">{err("guest_name")}</p>
          ) : null}
        </div>
        <div className="mt-3">
          <Label htmlFor="guest_email">Email</Label>
          <Input
            id="guest_email"
            name="guest_email"
            type="email"
            required
            placeholder="you@email.com"
          />
          {err("guest_email") ? (
            <p className="mt-1 text-xs text-red-700">{err("guest_email")}</p>
          ) : null}
        </div>
        <div className="mt-3">
          <Label htmlFor="guest_phone">Phone / WhatsApp</Label>
          <Input
            id="guest_phone"
            name="guest_phone"
            type="tel"
            required
            placeholder="+233 …"
          />
          {err("guest_phone") ? (
            <p className="mt-1 text-xs text-red-700">{err("guest_phone")}</p>
          ) : null}
        </div>
        <div className="mt-3">
          <Label htmlFor="message">Anything we should know? (optional)</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Late arrival, celebrating an anniversary, dietary needs…"
          />
        </div>
      </div>

      {nights > 0 ? (
        <div className="flex items-center justify-between border-t border-line pt-4 text-sm">
          <span className="text-muted">
            {formatCedis(priceCents)} × {nights} {nights === 1 ? "night" : "nights"}
          </span>
          <span className="font-display text-lg font-semibold">
            {formatCedis(total)}
          </span>
        </div>
      ) : null}

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending…
          </>
        ) : (
          "Request to book"
        )}
      </Button>
      <p className="text-center text-xs text-muted">
        No payment now — we&apos;ll confirm availability and email you to finalise.
      </p>
    </form>
  );
}
