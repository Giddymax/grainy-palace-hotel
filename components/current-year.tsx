"use client";

import { useEffect, useState } from "react";

/** Renders the current year, hydrated on the client so static pages stay
 *  deterministic under Cache Components. */
export function CurrentYear({ initial = 2026 }: { initial?: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => {
    // Client-only: the clock can't be read during a static prerender.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);
  return <>{year}</>;
}
