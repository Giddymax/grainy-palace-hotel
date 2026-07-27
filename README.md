# Grainy Palace Hotel

A modern boutique-hotel website for **Grainy Palace Hotel**, Airport Residential, Accra — Next.js 16 + Supabase. Marketing site, room catalogue, real booking requests, a contact/enquiry inbox, and a staff admin console.

> The site is fully functional **out of the box using bundled demo data**. Connecting Supabase (a few minutes — see `DEPLOYMENT.md`) turns on live bookings, enquiries and the admin dashboard.

## Features

- **Home / Rooms / Experiences / Gallery / Contact** — responsive, accessible, mobile-first.
- **Six room & suite types** with detail pages and a live-estimate **booking request form**.
- **Contact form** that saves enquiries to the database.
- **Transactional email** (Resend + react-email) — guest booking confirmation and reception alerts; degrades gracefully to no-op without a key.
- **Admin console** (`/admin`) — Supabase Auth protected: dashboard, manage bookings, read enquiries, edit room rates & availability.
- **SEO** — per-page metadata, JSON-LD (`Hotel`), Open Graph image, `sitemap.xml`, `robots.txt`, web manifest & favicons.
- **Performance** — Next 16 Cache Components (PPR), `next/image`, `next/font`, security headers.

## Tech stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · Supabase (Postgres, Auth, RLS) · Radix UI · lucide-react · zod · sonner · Resend + react-email.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are required to preview the site with demo content.

To enable the database + admin, copy `.env.example` to `.env.local`, fill in your Supabase keys, and run `supabase/schema.sql` in the Supabase SQL Editor. Full walkthrough in **[DEPLOYMENT.md](./DEPLOYMENT.md)**.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

## Project structure

```
app/
  (site)/        Public pages (home, rooms, experiences, gallery, contact)
  admin/         Staff console — (panel) group + standalone login
  actions/       Server Actions (booking, contact, admin mutations)
  sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.tsx
components/      UI primitives, header/footer, forms, room card, admin
lib/             Supabase clients, data fetchers, validation, site config
supabase/schema.sql   Idempotent schema: tables, RLS, indexes, seed data
proxy.ts         Next 16 route guard for /admin
```

## Customising

- **Brand & contact details:** `lib/site.ts`
- **Colours, fonts, grain texture:** design tokens in `app/globals.css` (`@theme`)
- **Rooms:** edit live in `/admin/rooms`, or the seed in `supabase/schema.sql` (mirror in `lib/rooms.ts` for the offline fallback)
- **Photography:** placeholder images are from Unsplash. Replace with the hotel's own photos (Supabase Storage or `public/`) before launch — see `DEPLOYMENT.md`.

## A note on `npm audit`

The reported advisories are all in **dev-only build tooling** (ESLint / PostCSS transitive deps) and never ship to the browser. Fixing them requires a breaking ESLint 10 upgrade, so they're intentionally left for now.
