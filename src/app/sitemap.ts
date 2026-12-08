import type { MetadataRoute } from "next";
import { CATEGORIES, products } from "../lib/products";

const BASE_URL = "https://souba.jakusha-no-tatakai.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const top: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  const osusume: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/osusume`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const categories: MetadataRoute.Sitemap = CATEGORIES.map((c) => ({
    url: `${BASE_URL}/category/${c.slug}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  const items: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${BASE_URL}/item/${p.id}`,
    lastModified: new Date(p.listedAt),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...top, ...osusume, ...categories, ...items];
}
