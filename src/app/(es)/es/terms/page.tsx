import { DocPage } from "@/components/DocPage";
import { terms } from "@/content/terms";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("es", "terms", `${terms.es.title} | ChessIA`, terms.es.meta);

export default function Page() {
  return <DocPage lang="es" page="terms" doc={terms.es} />;
}
