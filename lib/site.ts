/**
 * Central place for the hotel's identity and contact details.
 * These are realistic placeholders — replace with the real values before launch.
 */
export const site = {
  name: "Grainy Palace Hotel",
  shortName: "Grainy Palace",
  tagline: "A quiet palace on the Gulf of Guinea",
  description:
    "Grainy Palace Hotel is a modern boutique hotel in Airport Residential, Accra — 48 rooms and suites, an ocean-facing pool, and a kitchen that takes Ghanaian ingredients seriously.",
  // Contact — realistic placeholders, easy to find-and-replace.
  phone: "+233 30 274 8800",
  phoneHref: "+233302748800",
  whatsapp: "+233 55 012 9000",
  whatsappHref: "233550129000",
  email: "stay@grainypalace.com",
  address: {
    line1: "12 Nortei Ababio Loop",
    line2: "Airport Residential Area",
    city: "Accra",
    country: "Ghana",
  },
  mapQuery: "Airport Residential Area, Accra, Ghana",
  hours: {
    reception: "24 hours, every day",
    checkIn: "From 3:00 PM",
    checkOut: "Until 11:00 AM",
    restaurant: "6:30 AM – 11:00 PM",
  },
  socials: {
    instagram: "https://instagram.com/grainypalace",
    facebook: "https://facebook.com/grainypalace",
    x: "https://x.com/grainypalace",
  },
  // Used for canonical URLs, sitemap, OG. Override with NEXT_PUBLIC_SITE_URL.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://grainypalace.com",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;
