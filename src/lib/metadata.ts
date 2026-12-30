import type { Metadata } from "next";
import { APP_ID, SITE, href, type Lang, type Page } from "./site";

export function pageMetadata(lang: Lang, page: Page, title: string, description: string): Metadata {
  const url = href(lang, page);
  const image = { url: `/img/og-${lang}.jpg`, width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: href("en", page), es: href("es", page), "x-default": href("en", page) },
    },
    itunes: { appId: APP_ID },
    openGraph: {
      title,
      description,
      url,
      siteName: "ChessIA",
      type: "website",
      locale: lang === "en" ? "en_US" : "es_MX",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
