import { DocPage } from "@/components/DocPage";
import { privacy } from "@/content/privacy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "privacy", `${privacy.en.title} | ChessIA`, privacy.en.meta);

export default function Page() {
  return <DocPage lang="en" page="privacy" doc={privacy.en} />;
}
