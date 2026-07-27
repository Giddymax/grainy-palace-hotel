import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bed, Users, Maximize, Mountain, Check } from "lucide-react";
import { getRoom, getRooms } from "@/lib/data";
import { formatCedis } from "@/lib/utils";
import { BookingForm } from "@/components/booking-form";

export async function generateStaticParams() {
  const rooms = await getRooms();
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = await getRoom(slug);
  if (!room) return { title: "Room not found" };
  return {
    title: room.name,
    description: room.tagline,
    alternates: { canonical: `/rooms/${room.slug}` },
    openGraph: {
      title: `${room.name} · Grainy Palace Hotel`,
      description: room.tagline,
      images: [{ url: room.image_url }],
    },
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = await getRoom(slug);
  if (!room) notFound();

  const specs = [
    { icon: Bed, label: "Bed", value: room.bed },
    { icon: Users, label: "Sleeps", value: `${room.capacity} guests` },
    { icon: Maximize, label: "Size", value: `${room.size_sqm} m²` },
    { icon: Mountain, label: "View", value: room.view },
  ];

  return (
    <article>
      {/* Hero image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone sm:aspect-[21/9]">
        <Image
          src={room.image_url}
          alt={room.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-16">
        <Link
          href="/rooms"
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" /> All rooms
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          {/* Details */}
          <div>
            <p className="eyebrow">{room.view} view · {room.size_sqm} m²</p>
            <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
              {room.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              {room.tagline}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-line py-8 sm:grid-cols-4">
              {specs.map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <Icon className="size-5 text-accent" />
                  <dt className="mt-3 font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 max-w-2xl">
              <h2 className="font-display text-2xl font-semibold">The room</h2>
              <p className="mt-4 leading-relaxed text-muted">{room.description}</p>
            </div>

            <div className="mt-10">
              <h2 className="font-display text-2xl font-semibold">In every stay</h2>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {room.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-sm">
                    <Check className="size-4 shrink-0 text-accent" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            {room.gallery.length > 0 ? (
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {room.gallery.map((src, i) => (
                  <div
                    key={src}
                    className="relative aspect-[4/3] overflow-hidden bg-stone"
                  >
                    <Image
                      src={src}
                      alt={`${room.name} — view ${i + 1}`}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {/* Booking card */}
          <div className="lg:relative">
            <div className="lg:sticky lg:top-28">
              <div className="border border-line bg-paper p-6 shadow-[var(--shadow-soft)] sm:p-7">
                <div className="flex items-baseline justify-between border-b border-line pb-4">
                  <div>
                    <p className="font-display text-2xl font-semibold">
                      {formatCedis(room.price_cents)}
                    </p>
                    <p className="font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                      per night · incl. breakfast
                    </p>
                  </div>
                  <span className="rounded-full bg-accent-tint px-3 py-1 text-xs font-medium text-accent">
                    Available
                  </span>
                </div>
                <div className="pt-5">
                  <BookingForm
                    roomSlug={room.slug}
                    priceCents={room.price_cents}
                    capacity={room.capacity}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
