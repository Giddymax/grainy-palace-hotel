import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Wifi,
  UtensilsCrossed,
  Waves,
  Dumbbell,
  Car,
  Plane,
  Shirt,
  Coffee,
  BellRing,
  ShieldCheck,
  Wine,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Experiences & Amenities",
  description:
    "Dining, the pool deck, the spa and the concierge at Grainy Palace Hotel, Accra — plus curated experiences around the city and coast.",
  alternates: { canonical: "/experiences" },
};

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;

const features = [
  {
    kicker: "Dining",
    title: "The Kitchen",
    body: "Breakfast until eleven, à la carte all day, and a set dinner menu that changes with the market. Our chef cooks Ghanaian first — jollof done properly, grilled tilapia, groundnut soup — with a short list of things from further afield for the homesick.",
    image: u("1517248135467-4c7edcad34c4"),
  },
  {
    kicker: "Wellness",
    title: "The Pool & Spa",
    body: "A 25-metre pool on the deck, loungers under raffia shade, and a bar for the afternoon. Downstairs, four treatment rooms and a steam room — book a massage for the evening you land and thank yourself later.",
    image: u("1540555700478-4be289fbecef"),
  },
  {
    kicker: "The city",
    title: "Around Accra",
    body: "Our concierge knows the good version of everything: the quiet stretch of Labadi beach, the best kelewele after dark, Jamestown on a Sunday, a driver you can trust for the day. Ask at the desk — planning is on us.",
    image: u("1516026672322-bc52d61a55d5"),
  },
];

const amenities = [
  { icon: Wifi, label: "Fast Wi-Fi throughout" },
  { icon: Plane, label: "Airport pickup included" },
  { icon: Car, label: "Valet & secure parking" },
  { icon: UtensilsCrossed, label: "Restaurant & room service" },
  { icon: Wine, label: "Rooftop & pool bar" },
  { icon: Waves, label: "25 m outdoor pool" },
  { icon: Dumbbell, label: "24-hour fitness room" },
  { icon: BellRing, label: "24-hour concierge" },
  { icon: Shirt, label: "Same-day laundry" },
  { icon: Coffee, label: "In-room Nespresso" },
  { icon: Briefcase, label: "Meeting & event space" },
  { icon: ShieldCheck, label: "24-hour security" },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences & amenities"
        title="More than a place to sleep"
        subtitle="A kitchen worth staying in for, water to swim in, and a team who treat your time in Accra as theirs to look after."
      />

      {/* Alternating features */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="space-y-20 sm:space-y-28">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <div className={`relative aspect-[4/3] overflow-hidden bg-stone ${
                i % 2 === 1 ? "lg:order-2" : ""
              }`}>
                <Image
                  src={f.image}
                  alt={f.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <p className="eyebrow">{f.kicker}</p>
                <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                  {f.title}
                </h2>
                <p className="mt-5 leading-relaxed text-muted">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Amenities grid */}
      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="tick-rule pt-6">
            <p className="eyebrow">Every stay includes</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              The essentials, quietly handled
            </h2>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {amenities.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col gap-3">
                <Icon className="size-6 text-accent" />
                <span className="text-sm leading-snug">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">
          Ready when you are
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Choose a room, tell us your dates, and leave the rest to reception.
        </p>
        <div className="mt-7">
          <Button asChild size="lg">
            <Link href="/rooms">
              Book a stay <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
