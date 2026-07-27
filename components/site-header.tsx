"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { nav, site } from "@/lib/site";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // The home page opens on a dark hero, so the bar floats transparent there.
  const variant: "solid" | "overlay" = pathname === "/" ? "overlay" : "solid";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Light text only when we're in overlay mode and haven't scrolled.
  const light = variant === "overlay" && !scrolled;
  const solidBar = variant === "solid" || scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solidBar
          ? "border-b border-line bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <Link
          href="/"
          className="group flex flex-col leading-none"
          aria-label={`${site.name} — home`}
        >
          <span
            className={cn(
              "font-display text-lg font-semibold tracking-tight transition-colors sm:text-xl",
              light ? "text-paper" : "text-ink"
            )}
          >
            Grainy Palace
          </span>
          <span
            className={cn(
              "mt-0.5 font-mono text-[0.6rem] uppercase tracking-[0.3em] transition-colors",
              light ? "text-paper/70" : "text-muted"
            )}
          >
            Accra · Ghana
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.slice(1).map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm transition-colors",
                  light
                    ? "text-paper/85 hover:text-paper"
                    : "text-ink/75 hover:text-ink",
                  active && "after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:bg-accent"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            size="sm"
            variant={light ? "light" : "primary"}
            className="hidden sm:inline-flex"
          >
            <Link href="/rooms">Book a stay</Link>
          </Button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={cn(
              "inline-flex size-10 items-center justify-center lg:hidden",
              light ? "text-paper" : "text-ink"
            )}
          >
            <Menu className="size-6" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-ink text-paper transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div className="flex h-16 items-center justify-between px-5 sm:h-20 sm:px-8">
          <span className="font-display text-lg font-semibold">Grainy Palace</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="inline-flex size-10 items-center justify-center"
          >
            <X className="size-6" />
          </button>
        </div>
        <nav className="flex flex-col px-5 sm:px-8">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-paper/15 py-5 font-display text-3xl font-semibold tracking-tight"
            >
              <span className="font-mono text-xs text-brass">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="px-5 pt-8 sm:px-8">
          <Button asChild size="lg" variant="light" className="w-full">
            <Link href="/rooms" onClick={() => setOpen(false)}>
              Book a stay
            </Link>
          </Button>
          <p className="mt-6 font-mono text-xs text-paper/60">{site.phone}</p>
        </div>
      </div>
    </header>
  );
}
