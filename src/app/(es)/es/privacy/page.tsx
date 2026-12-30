import { DocPage } from "@/components/DocPage";
import { privacy } from "@/content/privacy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("es", "privacy", `${privacy.es.title} | ChessIA`, privacy.es.meta);

export default function Page() {
  return <DocPage lang="es" page="privacy" doc={privacy.es} />;
}
