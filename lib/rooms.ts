import type { Room } from "@/lib/types";

/**
 * Fallback room catalogue — mirrors the seed data in supabase/schema.sql.
 * Used whenever Supabase is not configured yet (local preview, first build)
 * so the site is fully populated out of the box. Once Supabase is connected,
 * live data from the `rooms` table takes over automatically.
 */
export const FALLBACK_ROOMS: Room[] = [
  {
    id: "seed-palm-court-studio",
    slug: "palm-court-studio",
    name: "Palm Court Studio",
    tagline: "A calm, light-filled studio opening onto the courtyard palms.",
    description:
      "Our entry studio keeps things quiet and considered: a king bed dressed in Ghanaian cotton, a compact work nook, and a private balcony framing the palm court. Everything you need, nothing you do not.",
    price_cents: 120000,
    currency: "GHS",
    capacity: 2,
    size_sqm: 32,
    bed: "King",
    view: "Courtyard",
    amenities: ["Free Wi-Fi", "Air conditioning", "Rain shower", "Nespresso machine", "Smart TV", "Work desk"],
    image_url:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: false,
    available: true,
    sort_order: 10,
  },
  {
    id: "seed-garden-terrace-room",
    slug: "garden-terrace-room",
    name: "Garden Terrace Room",
    tagline: "Ground-floor ease with a private terrace over the gardens.",
    description:
      "A generous room that steps straight out onto a planted terrace. Wake to birdsong from the frangipani, take breakfast outside, and let the city wait a little longer.",
    price_cents: 165000,
    currency: "GHS",
    capacity: 2,
    size_sqm: 40,
    bed: "King or Twin",
    view: "Gardens",
    amenities: ["Free Wi-Fi", "Air conditioning", "Private terrace", "Rain shower", "Nespresso machine", "Smart TV", "Mini bar"],
    image_url:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    available: true,
    sort_order: 20,
  },
  {
    id: "seed-atlantic-deluxe-room",
    slug: "atlantic-deluxe-room",
    name: "Atlantic Deluxe Room",
    tagline: "High floors, wide windows, the Gulf of Guinea on the horizon.",
    description:
      "Set on the upper floors, the Atlantic Deluxe trades the courtyard for the coastline. Floor-to-ceiling glass, a lounge chair positioned for the sunset, and a deep soaking tub for after.",
    price_cents: 210000,
    currency: "GHS",
    capacity: 2,
    size_sqm: 46,
    bed: "King",
    view: "Ocean",
    amenities: ["Free Wi-Fi", "Air conditioning", "Ocean view", "Soaking tub", "Rain shower", "Nespresso machine", "Smart TV", "Mini bar"],
    image_url:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    available: true,
    sort_order: 30,
  },
  {
    id: "seed-harmattan-suite",
    slug: "harmattan-suite",
    name: "Harmattan Suite",
    tagline: "A one-bedroom suite in warm, dry-season tones.",
    description:
      "A separate living room, a dining nook for four, and a bedroom wrapped in the ochres and umbers of the harmattan season. Made for longer stays and slow mornings.",
    price_cents: 320000,
    currency: "GHS",
    capacity: 3,
    size_sqm: 68,
    bed: "King + Sofa bed",
    view: "City & Gardens",
    amenities: ["Free Wi-Fi", "Air conditioning", "Separate living room", "Dining area", "Soaking tub", "Nespresso machine", "Two Smart TVs", "Mini bar", "Walk-in wardrobe"],
    image_url:
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    available: true,
    sort_order: 40,
  },
  {
    id: "seed-gold-coast-suite",
    slug: "gold-coast-suite",
    name: "Gold Coast Suite",
    tagline: "A corner suite where the palace name earns its keep.",
    description:
      "Two aspects of glass, a wraparound balcony, and a marble bath big enough to get lost in. The Gold Coast Suite is our love letter to a coastline that has always known its own worth.",
    price_cents: 480000,
    currency: "GHS",
    capacity: 3,
    size_sqm: 92,
    bed: "King",
    view: "Ocean & City",
    amenities: ["Free Wi-Fi", "Air conditioning", "Wraparound balcony", "Ocean view", "Marble bathroom", "Soaking tub", "Butler service", "Nespresso machine", "Two Smart TVs", "Mini bar"],
    image_url:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    available: true,
    sort_order: 50,
  },
  {
    id: "seed-presidential-palace-suite",
    slug: "presidential-palace-suite",
    name: "Presidential Palace Suite",
    tagline: "The top floor, in full. Private, panoramic, unhurried.",
    description:
      "The whole of the top floor: three-sixty views, a grand piano, a private terrace with a plunge pool, and a dedicated butler and chef on request. Reserved for those who would rather not choose.",
    price_cents: 950000,
    currency: "GHS",
    capacity: 4,
    size_sqm: 180,
    bed: "Two Kings",
    view: "Panoramic",
    amenities: ["Free Wi-Fi", "Air conditioning", "Private plunge pool", "Panoramic terrace", "Grand piano", "Dedicated butler", "Private chef on request", "Marble bathrooms", "Dressing room", "Mini bar"],
    image_url:
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80",
    ],
    featured: true,
    available: true,
    sort_order: 60,
  },
];
