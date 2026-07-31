import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo/site-config";
import { routing } from "@/i18n/routing";

const paths = ["", "/pakalpojumi", "/projekti", "/galerija", "/kontakti"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of paths) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
      });
    }
  }

  return entries;
}
