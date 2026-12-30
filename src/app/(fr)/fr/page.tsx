import { SiteHome } from "@/components/site-home";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("fr");

export default function Accueil() {
  return <SiteHome locale="fr" />;
}
