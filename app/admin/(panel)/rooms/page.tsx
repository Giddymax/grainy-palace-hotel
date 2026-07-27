import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { getAdminContext } from "@/lib/supabase/auth";
import { saveRoom } from "@/app/actions/admin";
import { AdminNotice } from "@/components/admin/admin-notice";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import type { Room } from "@/lib/types";

export default async function AdminRooms() {
  const ctx = await getAdminContext();
  if (!ctx.configured)
    return <AdminNotice title="Supabase not connected"><p>See DEPLOYMENT.md to connect the database, then rooms become editable here.</p></AdminNotice>;
  if (!ctx.isAdmin)
    return <AdminNotice title="Admin access required"><p>Ask an existing admin to grant your account access.</p></AdminNotice>;

  const supabase = await createClient();
  const { data } = await supabase.from("rooms").select("*").order("sort_order", { ascending: true });
  const rooms = (data ?? []) as Room[];

  return (
    <div>
      <header className="mb-8">
        <p className="eyebrow">Inventory</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Rooms</h1>
        <p className="mt-1 text-sm text-muted">
          Update nightly rates and visibility. Changes go live immediately.
        </p>
      </header>

      <div className="space-y-4">
        {rooms.map((room) => (
          <form
            key={room.id}
            action={saveRoom}
            className="grid gap-5 border border-line bg-paper p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center"
          >
            <input type="hidden" name="id" value={room.id} />
            <div className="relative h-20 w-28 shrink-0 overflow-hidden bg-stone">
              <Image src={room.image_url} alt={room.name} fill sizes="112px" className="object-cover" />
            </div>

            <div className="min-w-0">
              <h2 className="font-display text-lg font-semibold">{room.name}</h2>
              <p className="truncate text-sm text-muted">{room.tagline}</p>
              <div className="mt-3 flex flex-wrap items-end gap-5">
                <div>
                  <Label htmlFor={`price-${room.id}`}>Rate (GH₵ / night)</Label>
                  <Input
                    id={`price-${room.id}`}
                    name="price"
                    type="number"
                    min="0"
                    step="10"
                    defaultValue={room.price_cents / 100}
                    className="w-36"
                  />
                </div>
                <label className="flex items-center gap-2 pb-3 text-sm">
                  <input type="checkbox" name="available" defaultChecked={room.available} className="size-4 accent-[var(--color-accent)]" />
                  Available
                </label>
                <label className="flex items-center gap-2 pb-3 text-sm">
                  <input type="checkbox" name="featured" defaultChecked={room.featured} className="size-4 accent-[var(--color-accent)]" />
                  Featured
                </label>
              </div>
            </div>

            <Button type="submit" variant="ink" size="sm">Save</Button>
          </form>
        ))}
      </div>
    </div>
  );
}
