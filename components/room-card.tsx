import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Users, Maximize } from "lucide-react";
import type { Room } from "@/lib/types";
import { formatCedis } from "@/lib/utils";

export function RoomCard({ room, priority = false }: { room: Room; priority?: boolean }) {
  return (
    <Link
      href={`/rooms/${room.slug}`}
      className="group reveal flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-stone">
        <Image
          src={room.image_url}
          alt={room.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 bg-paper/95 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-ink">
          {room.view} view
        </span>
        <span className="absolute bottom-0 right-0 flex size-12 items-center justify-center bg-accent text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowUpRight className="size-5" />
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-semibold tracking-tight">
            {room.name}
          </h3>
          <p className="whitespace-nowrap text-sm">
            <span className="font-medium">{formatCedis(room.price_cents)}</span>
            <span className="text-muted"> / night</span>
          </p>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{room.tagline}</p>
        <div className="mt-4 flex items-center gap-5 border-t border-line pt-4 font-mono text-xs uppercase tracking-wider text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-3.5" /> {room.capacity} guests
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Maximize className="size-3.5" /> {room.size_sqm} m²
          </span>
        </div>
      </div>
    </Link>
  );
}
