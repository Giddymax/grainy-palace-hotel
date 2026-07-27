import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { site } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description:
    "Reach Grainy Palace Hotel in Airport Residential, Accra — phone, WhatsApp, email, address and directions, plus an enquiry form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    site.mapQuery
  )}&output=embed`;

  return (
    <>
      <PageHero
        eyebrow="Contact & directions"
        title="Come and find us"
        subtitle="Reservations, events, or a simple question — reach us however suits you. Reception is staffed around the clock."
      />

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          {/* Details */}
          <div>
            <div className="space-y-8">
              <ContactRow icon={MapPin} label="Address">
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.city}, {site.address.country}
              </ContactRow>
              <ContactRow icon={Phone} label="Telephone">
                <a href={`tel:${site.phoneHref}`} className="hover:text-accent">
                  {site.phone}
                </a>
              </ContactRow>
              <ContactRow icon={MessageCircle} label="WhatsApp">
                <a
                  href={`https://wa.me/${site.whatsappHref}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent"
                >
                  {site.whatsapp}
                </a>
              </ContactRow>
              <ContactRow icon={Mail} label="Email">
                <a href={`mailto:${site.email}`} className="hover:text-accent">
                  {site.email}
                </a>
              </ContactRow>
              <ContactRow icon={Clock} label="Hours">
                <span className="block">Reception · {site.hours.reception}</span>
                <span className="block">Check-in · {site.hours.checkIn}</span>
                <span className="block">Check-out · {site.hours.checkOut}</span>
                <span className="block">Restaurant · {site.hours.restaurant}</span>
              </ContactRow>
            </div>

            <div className="mt-10 aspect-[4/3] w-full overflow-hidden border border-line bg-stone">
              <iframe
                title="Map to Grainy Palace Hotel"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full"
              />
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
            <p className="mt-2 text-sm text-muted">
              We&apos;ll get back to you within one business day.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="inline-flex size-11 shrink-0 items-center justify-center border border-line">
        <Icon className="size-5 text-accent" />
      </span>
      <div>
        <p className="eyebrow">{label}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink">{children}</p>
      </div>
    </div>
  );
}
