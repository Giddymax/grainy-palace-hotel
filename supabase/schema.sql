-- =============================================================================
-- Grainy Palace Hotel — Supabase schema
-- Idempotent: safe to run repeatedly in the Supabase SQL Editor.
-- Row Level Security is enabled on EVERY table.
-- =============================================================================

-- Extensions -----------------------------------------------------------------
create extension if not exists "pgcrypto";

-- updated_at helper -----------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- =============================================================================
-- Profiles (role for admin gating)
-- =============================================================================
create table if not exists public.profiles (
  id         uuid primary key references auth.users (id) on delete cascade,
  email      text,
  full_name  text,
  role       text not null default 'staff' check (role in ('admin', 'staff')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Auto-create a profile row whenever a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Admin check — security definer so policies don't recurse into RLS.
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

drop policy if exists "profiles: read own or admin" on public.profiles;
create policy "profiles: read own or admin" on public.profiles
  for select using ((select auth.uid()) = id or (select public.is_admin()));

drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles
  for update using ((select auth.uid()) = id);

-- =============================================================================
-- Rooms (public catalogue)
-- =============================================================================
create table if not exists public.rooms (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  tagline     text not null default '',
  description text not null default '',
  price_cents integer not null default 0,          -- price per night, in pesewas (GHS * 100)
  currency    text not null default 'GHS',
  capacity    integer not null default 2,
  size_sqm    integer not null default 0,
  bed         text not null default '',
  view        text not null default '',
  amenities   text[] not null default '{}',
  image_url   text not null default '',
  gallery     text[] not null default '{}',
  featured    boolean not null default false,
  available   boolean not null default true,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists rooms_available_idx on public.rooms (available);
create index if not exists rooms_sort_idx on public.rooms (sort_order);

drop trigger if exists rooms_set_updated_at on public.rooms;
create trigger rooms_set_updated_at
  before update on public.rooms
  for each row execute function public.set_updated_at();

alter table public.rooms enable row level security;

drop policy if exists "rooms: public read available" on public.rooms;
create policy "rooms: public read available" on public.rooms
  for select using (available = true or (select public.is_admin()));

drop policy if exists "rooms: admin insert" on public.rooms;
create policy "rooms: admin insert" on public.rooms
  for insert with check ((select public.is_admin()));

drop policy if exists "rooms: admin update" on public.rooms;
create policy "rooms: admin update" on public.rooms
  for update using ((select public.is_admin()));

drop policy if exists "rooms: admin delete" on public.rooms;
create policy "rooms: admin delete" on public.rooms
  for delete using ((select public.is_admin()));

-- =============================================================================
-- Bookings (guests create; only admins read/manage)
-- =============================================================================
create table if not exists public.bookings (
  id          uuid primary key default gen_random_uuid(),
  room_id     uuid references public.rooms (id) on delete set null,
  room_name   text not null default '',
  guest_name  text not null,
  guest_email text not null,
  guest_phone text not null default '',
  check_in    date not null,
  check_out   date not null,
  guests      integer not null default 1 check (guests > 0),
  nights      integer not null default 1,
  total_cents integer not null default 0,
  message     text not null default '',
  status      text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  constraint bookings_dates_valid check (check_out > check_in)
);

create index if not exists bookings_room_idx on public.bookings (room_id);
create index if not exists bookings_status_idx on public.bookings (status);
create index if not exists bookings_created_idx on public.bookings (created_at desc);

drop trigger if exists bookings_set_updated_at on public.bookings;
create trigger bookings_set_updated_at
  before update on public.bookings
  for each row execute function public.set_updated_at();

alter table public.bookings enable row level security;

-- Anyone (anon) can request a booking; the Server Action validates the payload.
drop policy if exists "bookings: public create" on public.bookings;
create policy "bookings: public create" on public.bookings
  for insert with check (true);

drop policy if exists "bookings: admin read" on public.bookings;
create policy "bookings: admin read" on public.bookings
  for select using ((select public.is_admin()));

drop policy if exists "bookings: admin update" on public.bookings;
create policy "bookings: admin update" on public.bookings
  for update using ((select public.is_admin()));

drop policy if exists "bookings: admin delete" on public.bookings;
create policy "bookings: admin delete" on public.bookings
  for delete using ((select public.is_admin()));

-- =============================================================================
-- Inquiries (contact form)
-- =============================================================================
create table if not exists public.inquiries (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  email      text not null,
  phone      text not null default '',
  subject    text not null default '',
  message    text not null,
  status     text not null default 'new' check (status in ('new', 'read', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists inquiries_status_idx on public.inquiries (status);
create index if not exists inquiries_created_idx on public.inquiries (created_at desc);

alter table public.inquiries enable row level security;

drop policy if exists "inquiries: public create" on public.inquiries;
create policy "inquiries: public create" on public.inquiries
  for insert with check (true);

drop policy if exists "inquiries: admin read" on public.inquiries;
create policy "inquiries: admin read" on public.inquiries
  for select using ((select public.is_admin()));

drop policy if exists "inquiries: admin update" on public.inquiries;
create policy "inquiries: admin update" on public.inquiries
  for update using ((select public.is_admin()));

drop policy if exists "inquiries: admin delete" on public.inquiries;
create policy "inquiries: admin delete" on public.inquiries
  for delete using ((select public.is_admin()));

-- =============================================================================
-- Seed data — the six signature rooms (mirrors lib/rooms.ts fallback).
-- =============================================================================
insert into public.rooms
  (slug, name, tagline, description, price_cents, capacity, size_sqm, bed, view, amenities, image_url, gallery, featured, sort_order)
values
  (
    'palm-court-studio',
    'Palm Court Studio',
    'A calm, light-filled studio opening onto the courtyard palms.',
    'Our entry studio keeps things quiet and considered: a king bed dressed in Ghanaian cotton, a compact work nook, and a private balcony framing the palm court. Everything you need, nothing you do not.',
    120000, 2, 32, 'King', 'Courtyard',
    array['Free Wi-Fi', 'Air conditioning', 'Rain shower', 'Nespresso machine', 'Smart TV', 'Work desk'],
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=80',
    array[
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80'
    ],
    false, 10
  ),
  (
    'garden-terrace-room',
    'Garden Terrace Room',
    'Ground-floor ease with a private terrace over the gardens.',
    'A generous room that steps straight out onto a planted terrace. Wake to birdsong from the frangipani, take breakfast outside, and let the city wait a little longer.',
    165000, 2, 40, 'King or Twin', 'Gardens',
    array['Free Wi-Fi', 'Air conditioning', 'Private terrace', 'Rain shower', 'Nespresso machine', 'Smart TV', 'Mini bar'],
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80',
    array[
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?auto=format&fit=crop&w=1600&q=80'
    ],
    true, 20
  ),
  (
    'atlantic-deluxe-room',
    'Atlantic Deluxe Room',
    'High floors, wide windows, the Gulf of Guinea on the horizon.',
    'Set on the upper floors, the Atlantic Deluxe trades the courtyard for the coastline. Floor-to-ceiling glass, a lounge chair positioned for the sunset, and a deep soaking tub for after.',
    210000, 2, 46, 'King', 'Ocean',
    array['Free Wi-Fi', 'Air conditioning', 'Ocean view', 'Soaking tub', 'Rain shower', 'Nespresso machine', 'Smart TV', 'Mini bar'],
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80',
    array[
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1600&q=80'
    ],
    true, 30
  ),
  (
    'harmattan-suite',
    'Harmattan Suite',
    'A one-bedroom suite in warm, dry-season tones.',
    'A separate living room, a dining nook for four, and a bedroom wrapped in the ochres and umbers of the harmattan season. Made for longer stays and slow mornings.',
    320000, 3, 68, 'King + Sofa bed', 'City & Gardens',
    array['Free Wi-Fi', 'Air conditioning', 'Separate living room', 'Dining area', 'Soaking tub', 'Nespresso machine', 'Two Smart TVs', 'Mini bar', 'Walk-in wardrobe'],
    'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1600&q=80',
    array[
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80'
    ],
    true, 40
  ),
  (
    'gold-coast-suite',
    'Gold Coast Suite',
    'A corner suite where the palace name earns its keep.',
    'Two aspects of glass, a wraparound balcony, and a marble bath big enough to get lost in. The Gold Coast Suite is our love letter to a coastline that has always known its own worth.',
    480000, 3, 92, 'King', 'Ocean & City',
    array['Free Wi-Fi', 'Air conditioning', 'Wraparound balcony', 'Ocean view', 'Marble bathroom', 'Soaking tub', 'Butler service', 'Nespresso machine', 'Two Smart TVs', 'Mini bar'],
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80',
    array[
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1600&q=80'
    ],
    true, 50
  ),
  (
    'presidential-palace-suite',
    'Presidential Palace Suite',
    'The top floor, in full. Private, panoramic, unhurried.',
    'The whole of the top floor: three-sixty views, a grand piano, a private terrace with a plunge pool, and a dedicated butler and chef on request. Reserved for those who would rather not choose.',
    950000, 4, 180, 'Two Kings', 'Panoramic',
    array['Free Wi-Fi', 'Air conditioning', 'Private plunge pool', 'Panoramic terrace', 'Grand piano', 'Dedicated butler', 'Private chef on request', 'Marble bathrooms', 'Dressing room', 'Mini bar'],
    'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1600&q=80',
    array[
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1600&q=80'
    ],
    true, 60
  )
on conflict (slug) do nothing;

-- =============================================================================
-- Make yourself an admin AFTER signing up through /admin/login:
--   update public.profiles set role = 'admin' where email = 'you@example.com';
-- =============================================================================
