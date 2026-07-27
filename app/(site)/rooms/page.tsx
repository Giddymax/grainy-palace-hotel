import type { Metadata } from "next";
import { getRooms } from "@/lib/data";
import { formatCedis } from "@/lib/utils";
import { PageHero } from "@/components/page-hero";
import { RoomCard } from "@/components/room-card";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Six room and suite categories at Grainy Palace Hotel, Accra — from the light-filled Palm Court Studio to the panoramic Presidential Palace Suite.",
  alternates: { canonical: "/rooms" },
};

export default async function RoomsPage() {
  const rooms = await getRooms();
  const from = Math.min(...rooms.map((r) => r.price_cents));

  return (
    <>
      <PageHero
        eyebrow="Rooms & suites"
        title="Six ways to stay"
        subtitle={`Every room is different and every room is quiet. Rates from ${formatCedis(
          from
        )} per night, including breakfast, Wi-Fi and airport pickup.`}
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, i) => (
            <RoomCard key={room.id} room={room} priority={i < 2} />
          ))}
        </div>
      </section>
    </>
  );
}
