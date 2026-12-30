import Link from "next/link";
import type { ReactNode } from "react";
import { common } from "@/content/common";
import { home } from "@/content/home";
import { APP_STORE, href, type Lang, type Page } from "@/lib/site";
import { Wordmark } from "./Wordmark";

const names: Record<Lang, string> = { en: "English", es: "Español" };

function Languages({ lang, page }: { lang: Lang; page: Page }) {
  return (
    <nav className="languages" aria-label={common[lang].language}>
      {(["en", "es"] as const).map((l) => (
        // A plain link: each language is its own document with its own <html lang>
        <a key={l} href={href(l, page)} hrefLang={l} lang={l} aria-label={names[l]} aria-current={l === lang ? "true" : undefined}>
          {l.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}

export function Shell({ lang, page, children }: { lang: Lang; page: Page; children: ReactNode }) {
  const t = common[lang];
  const nav = home[lang].nav;
  const root = href(lang, "home");
  return (
    <>
      <a className="skip" href="#content">
        {t.skip}
      </a>
      <header className="top">
        <Link className="brand" href={root} aria-label={t.home}>
          <img src="/img/app-icon.webp" width={36} height={36} alt="" />
          <Wordmark />
        </Link>
        <nav className="sections" aria-label={t.menu}>
          {(Object.keys(nav) as (keyof typeof nav)[]).map((id) => (
            <a key={id} href={`${root}#${id}`}>
              {nav[id]}
            </a>
          ))}
        </nav>
        <Languages lang={lang} page={page} />
        <a className="get" href={APP_STORE}>
          {t.get}
        </a>
      </header>
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <footer className="foot">
        <div className="foot-row">
          <Link className="brand" href={root} aria-label={t.home}>
            <img src="/img/app-icon.webp" width={36} height={36} alt="" loading="lazy" />
            <Wordmark />
          </Link>
          <nav className="foot-links" aria-label={t.footer}>
            {(["privacy", "support", "terms"] as const).map((p) => (
              <Link key={p} href={href(lang, p)} aria-current={p === page ? "page" : undefined}>
                {t.pages[p]}
              </Link>
            ))}
            <a href={APP_STORE}>App Store</a>
          </nav>
          <Languages lang={lang} page={page} />
        </div>
        <p className="marks">{t.marks}</p>
        <p className="marks">© 2026 ChessIA</p>
      </footer>
    </>
  );
}
