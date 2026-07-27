import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getFeaturedRooms } from "@/lib/data";
import { site } from "@/lib/site";
import { formatCedis } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RoomCard } from "@/components/room-card";

const HERO =
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2400&q=80";

const experiences = [
  {
    title: "The Kitchen",
    copy: "A daily-changing menu built on Ghanaian ingredients — from Volta rice to coastal snapper.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "The Pool Deck",
    copy: "A 25-metre pool facing the water, shaded loungers, and a bar that runs late.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    title: "The Spa",
    copy: "Four treatment rooms, a steam room, and therapists who know how to undo a long flight.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=80",
  },
];

export default async function HomePage() {
  const featured = await getFeaturedRooms();
  const rooms = featured.slice(0, 3);
  const from = Math.min(...featured.map((r) => r.price_cents));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phoneHref,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressCountry: "GH",
    },
    priceRange: "₵₵₵",
    starRating: { "@type": "Rating", ratingValue: "5" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero ------------------------------------------------------------- */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-paper grain-strong">
        <Image
          src={HERO}
          alt="Grainy Palace Hotel at dusk"
          fill
          priority
          sizes="100vw"
          className="kenburns object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/40" />

        <div className="relative z-[2] mx-auto w-full max-w-7xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24">
          <p className="eyebrow text-paper/70">
            Airport Residential · Accra, Ghana
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,8vw,6.5rem)] font-semibold leading-[0.95]">
            A quiet palace on the Gulf&nbsp;of&nbsp;Guinea.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/80 sm:text-lg">
            Forty-eight rooms and suites where warm materials, generous light
            and unhurried service make Accra feel like somewhere you already
            belong.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg">
              <Link href="/rooms">
                Book a stay <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="light">
              <Link href="/experiences">Explore the hotel</Link>
            </Button>
            <p className="mt-2 font-mono text-xs uppercase tracking-widest text-paper/60 sm:mt-0 sm:ml-4">
              Rooms from {formatCedis(from)} / night
            </p>
          </div>
        </div>
      </section>

      {/* Statement -------------------------------------------------------- */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <div>
            <p className="eyebrow">Est. 2019 — Accra</p>
            <h2 className="reveal mt-5 font-display text-3xl font-semibold leading-tight sm:text-[2.75rem]">
              We named it for the grain — the texture in the wood, the linen,
              the light at five o&apos;clock.
            </h2>
          </div>
          <div className="reveal flex flex-col justify-end">
            <p className="text-base leading-relaxed text-muted">
              Grainy Palace is a family-run boutique hotel a few minutes from
              Kotoka International Airport. We keep the palette warm and the
              details honest: raffia and brass, hand-thrown ceramics, cotton
              woven up the coast. Nothing shouts. Everything is meant to be
              touched.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-6">
              {[
                ["48", "Rooms & suites"],
                ["7 min", "From the airport"],
                ["24 hr", "Reception & concierge"],
              ].map(([n, label]) => (
                <div key={label}>
                  <dt className="font-display text-2xl font-semibold sm:text-3xl">
                    {n}
                  </dt>
                  <dd className="mt-1 font-mono text-[0.7rem] uppercase tracking-wider text-muted">
                    {label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Featured rooms --------------------------------------------------- */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="tick-rule flex flex-wrap items-end justify-between gap-4 pt-6">
            <div>
              <p className="eyebrow">Rooms &amp; suites</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                Where you&apos;ll stay
              </h2>
            </div>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
            >
              View all rooms <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, i) => (
              <RoomCard key={room.id} room={room} priority={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Experiences ------------------------------------------------------ */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="tick-rule pt-6">
          <p className="eyebrow">The hotel</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
            Reasons to come down from your room
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {experiences.map((x) => (
            <article key={x.title} className="reveal group">
              <div className="relative aspect-[4/3] overflow-hidden bg-stone">
                <Image
                  src={x.image}
                  alt={x.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">
                {x.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{x.copy}</p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <Button asChild variant="outline">
            <Link href="/experiences">
              All experiences <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Signature grain band -------------------------------------------- */}
      <section className="relative overflow-hidden bg-ink text-paper grain-strong">
        <div className="relative z-[2] mx-auto max-w-5xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <p className="eyebrow text-paper/60">A note from the front desk</p>
          <blockquote className="mt-6 font-display text-2xl font-medium leading-snug sm:text-4xl sm:leading-tight">
            &ldquo;Akwaaba. You are welcome here — for a night, a week, or the
            long way home.&rdquo;
          </blockquote>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-brass">
            Ama Serwaa · General Manager
          </p>
          <div className="mt-12">
            <Button asChild size="lg" variant="light">
              <Link href="/rooms">
                Check availability <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
