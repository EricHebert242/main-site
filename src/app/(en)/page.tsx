import { SiteHome } from "@/components/site-home";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("en");

export default function Home() {
  return <SiteHome locale="en" redirectFromBrowser />;
}
