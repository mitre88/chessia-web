import { SupportPage } from "@/components/SupportPage";
import { support } from "@/content/support";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("es", "support", `${support.es.title} | ChessIA`, support.es.meta);

export default function Page() {
  return <SupportPage lang="es" />;
}
