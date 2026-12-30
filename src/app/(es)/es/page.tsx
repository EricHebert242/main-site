import { SiteHome } from "@/components/site-home";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("es");

export default function Inicio() {
  return <SiteHome locale="es" />;
}
