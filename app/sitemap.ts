import type { MetadataRoute } from "next";
import { getRooms } from "@/lib/data";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/$/, "");
  const rooms = await getRooms();

  const staticRoutes = ["", "/rooms", "/experiences", "/gallery", "/contact"].map(
    (path) => ({
      url: `${base}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })
  );

  const roomRoutes = rooms.map((r) => ({
    url: `${base}/rooms/${r.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...roomRoutes];
}
