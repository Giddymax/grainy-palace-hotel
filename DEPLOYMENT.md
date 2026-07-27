# Deploying Grainy Palace Hotel

This guide assumes you have **never used Supabase or Vercel before**. Take it one step at a time — it takes about 20 minutes.

You will:

1. Create a free Supabase project (the database + login system).
2. Run one SQL file to set up the tables.
3. Copy two keys into the app.
4. Put the code on Vercel so it's live on the internet.
5. Make yourself an admin.

---

## Part 1 — Create the database (Supabase)

1. Go to **https://supabase.com** and sign up (free).
2. Click **New project**. Give it a name like `grainy-palace`, choose a strong database password (save it somewhere), pick the region closest to Ghana (e.g. **West EU** / **London**), and click **Create new project**. Wait ~2 minutes for it to finish setting up.

### Run the schema

3. In the left sidebar click **SQL Editor** → **New query**.
4. Open the file **`supabase/schema.sql`** from this project, copy **all** of it, and paste it into the editor.
5. Click **Run**. You should see "Success. No rows returned." This creates the `rooms`, `bookings`, `inquiries` and `profiles` tables, security rules, and six sample rooms.
   - It's safe to run again later if you change it — the file is written to be re-runnable.

### Get your API keys

6. In the sidebar go to **Project Settings** (gear icon) → **API**.
7. Copy these two values:
   - **Project URL** → this is your `NEXT_PUBLIC_SUPABASE_URL`
   - **Project API keys → `anon` `public`** → this is your `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## Part 2 — Run it locally (optional but recommended)

1. In the project folder, copy `.env.example` to a new file named `.env.local`.
2. Paste your two keys in:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```
3. Run:
   ```bash
   npm install
   npm run dev
   ```
4. Open http://localhost:3000. Try booking a room — then check it landed in Supabase (**Table Editor → bookings**).

---

## Part 3 — Put it live (Vercel)

1. Push this project to a **GitHub** repository (Vercel deploys from GitHub).
2. Go to **https://vercel.com**, sign up with GitHub, and click **Add New… → Project**.
3. **Import** your repository. Vercel auto-detects Next.js — leave the build settings as they are.
4. Before deploying, open **Environment Variables** and add:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | your Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | your anon public key |
   | `NEXT_PUBLIC_SITE_URL` | your live URL, e.g. `https://grainypalace.vercel.app` |

5. Click **Deploy**. After a minute or two you'll get a live link. 🎉

### Connect Supabase to your live domain

6. Back in Supabase → **Authentication → URL Configuration**, set the **Site URL** to your Vercel URL, and add it under **Redirect URLs** too. This makes staff login work on the live site.

---

## Part 4 — Create your admin login

The admin console lives at **`/admin`**.

1. On your live site (or locally), go to `/admin/login`.
2. You need a user account first. The quickest way: in Supabase → **Authentication → Users → Add user**, create one with your email and a password (tick "Auto Confirm User").
3. Now make that user an **admin**. In Supabase → **SQL Editor**, run (using your email):
   ```sql
   update public.profiles set role = 'admin' where email = 'you@example.com';
   ```
4. Go to `/admin/login`, sign in, and you're in. You can now manage bookings, read enquiries, and edit room rates.

> Staff who sign in but aren't set to `admin` will see a friendly "access required" message — the database security rules (RLS) keep their data hidden until you promote them.

---

## Part 5 — Turn on email (Resend, optional)

By default, bookings and enquiries are saved to the database and shown in the admin console — no email is sent. To also email a **confirmation to the guest** and an **alert to reception**:

1. Sign up free at **https://resend.com**.
2. Create an **API key** (API Keys → Create). Copy it.
3. Add these to `.env.local` (and to Vercel's Environment Variables):
   ```
   RESEND_API_KEY=re_xxxxxxxx
   RESEND_FROM=Grainy Palace Hotel <stay@yourdomain.com>
   HOTEL_NOTIFY_EMAIL=reception@yourdomain.com
   ```
4. **Sending from your own address** requires verifying your domain in Resend (Domains → Add Domain, then add the DNS records they give you). Until then, leave `RESEND_FROM` blank — Resend uses a shared test sender that only delivers to your own account email, which is perfect for testing.
5. Redeploy. That's it — the code sends automatically and, if the key is ever missing, simply skips email without breaking bookings.

---

## Part 6 — Make it yours (before launch)

- **Contact details, address, phone, socials:** edit `lib/site.ts`.
- **Room photos & marketing photos:** the site currently uses tasteful Unsplash placeholders. Replace them with real hotel photography:
  - Easiest: create a **public bucket** in Supabase → **Storage** (e.g. `room-photos`), upload images, and paste their public URLs into each room via **/admin/rooms** (or the `image_url` / `gallery` columns). The `*.supabase.co` image host is already whitelisted.
  - Or drop files in the `public/` folder and reference them like `/rooms/atlantic.jpg`.
- **Colours / fonts / the grain texture:** all live in `app/globals.css` under `@theme`.

---

## Troubleshooting

- **Booking says "received" but nothing appears in Supabase** → your env keys are missing or wrong; the app fell back to demo mode. Re-check `.env.local` / Vercel env vars and redeploy.
- **Can't sign in to /admin** → confirm the user exists in Supabase Auth and the Site URL is set (Part 3, step 6).
- **/admin shows "not an admin yet"** → run the `update ... set role = 'admin'` SQL from Part 4.
- **Build fails on Vercel** → run `npm run build` locally first; it must pass cleanly.
