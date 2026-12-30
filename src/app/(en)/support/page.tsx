import { SupportPage } from "@/components/SupportPage";
import { support } from "@/content/support";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "support", `${support.en.title} | ChessIA`, support.en.meta);

export default function Page() {
  return <SupportPage lang="en" />;
}
