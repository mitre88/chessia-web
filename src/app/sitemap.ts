import type { MetadataRoute } from "next";
import { SITE, UPDATED, href, type Page } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return (["home", "privacy", "support", "terms"] as Page[]).flatMap((page) =>
    (["en", "es"] as const).map((lang) => ({
      url: SITE + href(lang, page),
      lastModified: UPDATED,
      alternates: { languages: { en: SITE + href("en", page), es: SITE + href("es", page) } },
    })),
  );
}
