import { home } from "@/content/home";
import { APP_ID, APP_STORE, SITE, href, type Lang } from "@/lib/site";
import Link from "next/link";
import { Board } from "./Board";
import { Phone } from "./Phone";
import { Shell } from "./Shell";
import { StoreBadge } from "./StoreBadge";

const lineup = ["rook", "knight", "bishop", "queen", "king", "pawn"];

export function Home({ lang }: { lang: Lang }) {
  const t = home[lang];
  const data = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "ChessIA",
    description: t.description,
    url: SITE + href(lang, "home"),
    image: `${SITE}/icon.png`,
    installUrl: APP_STORE,
    identifier: APP_ID,
    operatingSystem: "iOS 26, iPadOS 26",
    applicationCategory: "GameApplication",
    inLanguage: ["en", "es", "fr"],
  };
  return (
    <Shell lang={lang} page="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />

      <section className="hero">
        <div className="hero-head">
          <p className="tagline">{t.hero.tagline}</p>
          <h1>{t.hero.title}</h1>
        </div>
        <div className="hero-side">
          <p className="lead">{t.hero.lead}</p>
          <StoreBadge lang={lang} />
          <p className="small">{t.hero.needs}</p>
        </div>
        <Board label={t.hero.boardLabel} game={t.hero.game} moves={t.hero.moves} replay={t.hero.replay} />
      </section>

      <section className="device" id="device">
        <div className="device-art">
          <Phone shot="rivals" alt={t.device.phoneAlt} />
          <figure className="tip">
            <img src="/img/detail-tip-2.webp" width={1206} height={520} alt={t.device.tipAlt} loading="lazy" decoding="async" />
            <figcaption>{t.device.tipCaption}</figcaption>
          </figure>
        </div>
        <div className="device-text">
          <h2>{t.device.title}</h2>
          <p className="lead">{t.device.lead}</p>
          <h3 className="modes-title">{t.device.modesTitle}</h3>
          <ul className="modes">
            {t.device.modes.map((m) => (
              <li key={m.name}>
                <img src={`/img/${m.piece}-white.webp`} width={384} height={384} alt="" loading="lazy" />
                <div>
                  <h4>{m.name}</h4>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="small">{t.device.needs}</p>
        </div>
      </section>

      <section className="cloud" id="cloud">
        <div className="cloud-in">
          <div className="cloud-head">
            <h2>{t.cloud.title}</h2>
            <p className="lead">{t.cloud.lead}</p>
          </div>
          <ul className="plates">
            {t.cloud.providers.map((p) => (
              <li key={p.name} data-tone={p.tone}>
                <span className="plate-model">{p.model}</span>
                <span className="plate-name">{p.name}</span>
              </li>
            ))}
          </ul>
          <img className="cloud-shot" src="/img/detail-cloud-2.webp" width={960} height={1460} alt={t.cloud.shotAlt} loading="lazy" decoding="async" />
          <div className="key">
            <h3>{t.cloud.keyTitle}</h3>
            <ol>
              {t.cloud.key.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ol>
            <Link className="more" href={`${href(lang, "support")}#keys`}>
              {t.cloud.keyLink}
            </Link>
          </div>
          <div className="engine">
            <h3>{t.cloud.engineTitle}</h3>
            <p>{t.cloud.engine}</p>
            <blockquote>{t.cloud.engineQuote}</blockquote>
          </div>
        </div>
      </section>

      <section className="wood" id="board">
        <div className="wood-board">
          <img src="/img/detail-board-2.webp" width={1176} height={1176} alt={t.board.boardAlt} loading="lazy" decoding="async" />
        </div>
        <div className="wood-text">
          <h2>{t.board.title}</h2>
          <p className="lead">{t.board.lead}</p>
          <dl className="features">
            {t.board.features.map((f) => (
              <div key={f.name}>
                <dt>{f.name}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="talk">
          <div>
            <h3>{t.board.talkTitle}</h3>
            <p className="lead">{t.board.talk}</p>
          </div>
          <img src="/img/detail-check.webp" width={1206} height={774} alt={t.board.bubbleAlt} loading="lazy" decoding="async" />
        </div>
        <div className="stand" aria-hidden="true">
          <div className="lineup">
          {lineup.map((p) => (
            <img key={p} src={`/img/${p}-black.webp`} width={384} height={384} alt="" loading="lazy" />
          ))}
          {[...lineup].reverse().map((p) => (
            <img key={p} src={`/img/${p}-white.webp`} width={384} height={384} alt="" loading="lazy" />
          ))}
          </div>
          <img className="shelf" src="/img/walnut.webp" width={1296} height={36} alt="" loading="lazy" />
        </div>
      </section>

      <section className="games" id="games">
        <div className="games-text">
          <h2>{t.games.title}</h2>
          <p className="lead">{t.games.lead}</p>
          <p>{t.games.history}</p>
          <p>{t.games.reminders}</p>
        </div>
        <div className="games-art">
          <Phone shot="home" alt={t.games.homeAlt} />
          <Phone shot="victory" alt={t.games.victoryAlt} className="phone-low" />
        </div>
      </section>

      <section className="maple">
        <div className="maple-in">
          <div className="maple-text">
            <h2>{t.privacy.title}</h2>
            <p className="lead">{t.privacy.lead}</p>
            <dl className="ledger">
              {t.privacy.rows.map((r) => (
                <div key={r.who}>
                  <dt>{r.who}</dt>
                  <dd>{r.what}</dd>
                </div>
              ))}
            </dl>
            <Link className="more" href={href(lang, "privacy")}>
              {t.privacy.link}
            </Link>
          </div>
          <Phone shot="settings" alt={t.privacy.phoneAlt} />
        </div>
      </section>

      <section className="final">
        <img className="final-kings" src="/img/kings.webp" width={640} height={420} alt="" loading="lazy" />
        <h2>{t.final.title}</h2>
        <StoreBadge lang={lang} />
        <p className="small">{t.final.text}</p>
      </section>
    </Shell>
  );
}
