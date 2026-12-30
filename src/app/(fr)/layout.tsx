import type { ReactNode } from "react";

import { inter, jetbrainsMono } from "@/lib/fonts";
import { sharedMetadata, sharedViewport } from "@/lib/metadata";
import "../globals.css";

// French root layout: /fr. Its <html lang> is "fr" in the static HTML.
export const metadata = sharedMetadata;
export const viewport = sharedViewport;

export default function FrenchLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
