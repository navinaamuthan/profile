import type { MetadataRoute } from "next";
import { pages } from "@/data/pages";

const base = "https://navinaamuthan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...pages.map((p) => ({ url: base + p.href, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
