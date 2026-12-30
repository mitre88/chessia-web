import { DocPage } from "@/components/DocPage";
import { terms } from "@/content/terms";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "terms", `${terms.en.title} | ChessIA`, terms.en.meta);

export default function Page() {
  return <DocPage lang="en" page="terms" doc={terms.en} />;
}
