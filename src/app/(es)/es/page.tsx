import { Home } from "@/components/Home";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("es", "home", home.es.title, home.es.description);

export default function Page() {
  return <Home lang="es" />;
}
