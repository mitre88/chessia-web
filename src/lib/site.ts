export const SITE = "https://chessia-web.vercel.app";
export const APP_ID = "6761317879";
export const APP_STORE = `https://apps.apple.com/app/id${APP_ID}`;
export const SUPPORT_EMAIL = "bedr10_capacitacion@hotmail.com";
export const UPDATED = "2026-12-29";

export type Lang = "en" | "es";
export type Page = "home" | "privacy" | "support" | "terms";

const paths: Record<Page, string> = { home: "", privacy: "/privacy", support: "/support", terms: "/terms" };

export function href(lang: Lang, page: Page) {
  return (lang === "es" ? "/es" : "") + paths[page] || "/";
}
