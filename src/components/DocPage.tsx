import type { ReactNode } from "react";
import { common } from "@/content/common";
import { UPDATED, type Lang, type Page } from "@/lib/site";
import { Shell } from "./Shell";

export type Doc = {
  title: string;
  meta: string;
  intro: string;
  sections: { id: string; h: string; body: (ReactNode | string[])[] }[];
};

export function DocPage({ lang, page, doc }: { lang: Lang; page: Page; doc: Doc }) {
  const date = new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es-MX", { dateStyle: "long", timeZone: "UTC" }).format(new Date(UPDATED));
  return (
    <Shell lang={lang} page={page}>
      <article className="doc">
        <header className="doc-head">
          <h1>{doc.title}</h1>
          <p className="small">
            {common[lang].updated}: <time dateTime={UPDATED}>{date}</time>
          </p>
          <p className="lead">{doc.intro}</p>
        </header>
        <div className="doc-body">
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.h}</h2>
              <div>
                {s.body.map((b, i) =>
                  Array.isArray(b) ? (
                    <ul key={i}>
                      {b.map((item) => (
                        <li key={String(item)}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>{b}</p>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </article>
    </Shell>
  );
}
