import { APP_STORE, type Lang } from "@/lib/site";
import { common } from "@/content/common";

/** Apple's own badge artwork, in the language of the page. */
export function StoreBadge({ lang }: { lang: Lang }) {
  return (
    <a className="badge" href={APP_STORE} aria-label={common[lang].badge}>
      <img src={`/img/app-store-${lang}.svg`} width={180} height={60} alt="" />
    </a>
  );
}
