import type { ReactNode } from "react";

import { inter, jetbrainsMono } from "@/lib/fonts";
import { sharedMetadata, sharedViewport } from "@/lib/metadata";
import "../globals.css";

// Spanish root layout: /es. Its <html lang> is "es" in the static HTML.
export const metadata = sharedMetadata;
export const viewport = sharedViewport;

export default function SpanishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
