import type { MetadataRoute } from "next";
import { locales, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${site.url}/${locale}/`,
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}/`])) },
  }));
}
