import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual tour of Grainy Palace Hotel, Accra — rooms, the pool deck, the kitchen, the spa and the coast.",
  alternates: { canonical: "/gallery" },
};

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const GALLERY: { src: string; alt: string; w: number; h: number }[] = [
  { src: u("1566073771259-6a8506099945"), alt: "The hotel at dusk", w: 900, h: 1200 },
  { src: u("1571896349842-33c89424de2d"), alt: "The pool deck", w: 1200, h: 800 },
  { src: u("1618773928121-c32242e63f39"), alt: "A garden terrace room", w: 900, h: 1100 },
  { src: u("1517248135467-4c7edcad34c4"), alt: "The kitchen", w: 1200, h: 900 },
  { src: u("1540555700478-4be289fbecef"), alt: "The spa", w: 900, h: 1200 },
  { src: u("1582719478250-c89cae4dc85b"), alt: "An ocean-facing room", w: 1200, h: 800 },
  { src: u("1445019980597-93fa8acb246c"), alt: "The lobby lounge", w: 1200, h: 850 },
  { src: u("1578683010236-d716f9a3f461"), alt: "A corner suite", w: 900, h: 1150 },
  { src: u("1551882547-ff40c63fe5fa"), alt: "Morning by the water", w: 1200, h: 800 },
  { src: u("1591088398332-8a7791972843"), alt: "Suite living room", w: 900, h: 1100 },
  { src: u("1560448204-e02f11c3d0e2"), alt: "Bathroom detail", w: 1200, h: 900 },
  { src: u("1522708323590-d24dbb6b0267"), alt: "Turndown detail", w: 900, h: 1150 },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A look around"
        subtitle="Photography is a promise. Here's ours — rooms, water, food and light, more or less as you'll find them."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {GALLERY.map((g, i) => (
            <figure
              key={g.src}
              className="reveal relative block break-inside-avoid overflow-hidden bg-stone"
            >
              <Image
                src={g.src}
                alt={g.alt}
                width={g.w}
                height={g.h}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={i < 3}
                className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </figure>
          ))}
        </div>

        <div className="mt-16 border-t border-line pt-12 text-center">
          <h2 className="font-display text-3xl font-semibold">Like what you see?</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            The rooms look even better in person. Reserve yours and come see.
          </p>
          <div className="mt-7">
            <Button asChild size="lg">
              <Link href="/rooms">
                Explore rooms <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
