import { support } from "@/content/support";
import { SUPPORT_EMAIL, type Lang } from "@/lib/site";
import { Shell } from "./Shell";

export function SupportPage({ lang }: { lang: Lang }) {
  const t = support[lang];
  return (
    <Shell lang={lang} page="support">
      <article className="doc">
        <header className="doc-head support-head">
          <div>
            <h1>{t.title}</h1>
            <p className="lead">{t.intro}</p>
          </div>
          <img src="/img/knight-white.webp" width={384} height={384} alt="" />
        </header>
        <section className="contact" id="contact">
          <h2>{t.contactTitle}</h2>
          <div>
            <a className="contact-mail" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(t.subject)}`}>
              {SUPPORT_EMAIL}
            </a>
            <p>{t.contact}</p>
            <p>{t.contactNote}</p>
          </div>
        </section>
        <div className="doc-body">
          {t.groups.map((g) => (
            <section key={g.id} id={g.id}>
              <h2>{g.h}</h2>
              <div>
                {g.intro && <p>{g.intro}</p>}
                <div className="faqs">
                  {g.items.map((f) => (
                    <details key={f.q}>
                      <summary>
                        <h3>{f.q}</h3>
                      </summary>
                      {f.a.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </details>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      </article>
    </Shell>
  );
}
