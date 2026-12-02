import type { MetadataRoute } from "next";
import { PROPERTIES } from "@/data/properties";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://josynovaes.vercel.app");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/imoveis`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/sobre`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/regras`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contato`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const propertyRoutes: MetadataRoute.Sitemap = PROPERTIES.map((property) => ({
    url: `${SITE_URL}/imoveis/${property.slug}`,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [...staticRoutes, ...propertyRoutes];
}
