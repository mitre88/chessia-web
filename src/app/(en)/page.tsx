import { Home } from "@/components/Home";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "home", home.en.title, home.en.description);

export default function Page() {
  return <Home lang="en" />;
}
