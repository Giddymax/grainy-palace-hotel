import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";
import { CurrentYear } from "@/components/current-year";

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-ink text-paper grain-strong">
      <div className="relative z-[2] mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">
              Grainy Palace Hotel
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.3em] text-brass">
              Accra · Ghana
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/70">
              {site.tagline}. Forty-eight rooms and suites a short drive from
              Kotoka International Airport and the coast.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {(
                [
                  ["Instagram", site.socials.instagram],
                  ["Facebook", site.socials.facebook],
                  ["X / Twitter", site.socials.x],
                ] as const
              ).map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-paper/25 px-3 py-1.5 font-mono text-[0.65rem] uppercase tracking-widest text-paper/80 transition-colors hover:bg-paper hover:text-ink"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow text-paper/50">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-paper/80 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="text-paper/45 transition-colors hover:text-paper"
                >
                  Staff login
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-paper/50">Visit &amp; reserve</p>
            <ul className="mt-5 space-y-4 text-sm text-paper/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brass" />
                <span>
                  {site.address.line1}, {site.address.line2}
                  <br />
                  {site.address.city}, {site.address.country}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-brass" />
                <a
                  href={`tel:${site.phoneHref}`}
                  className="transition-colors hover:text-paper"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-brass" />
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-paper"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-paper/15 pt-6 text-xs text-paper/50 sm:flex-row">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-widest">
            Reception open {site.hours.reception}
          </p>
        </div>
      </div>
    </footer>
  );
}
