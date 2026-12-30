import type { ReactNode } from "react";

import { inter, jetbrainsMono } from "@/lib/fonts";
import { sharedMetadata, sharedViewport } from "@/lib/metadata";
import "../globals.css";

// Portuguese root layout: /pt. Its <html lang> is "pt-BR" in the static HTML.
export const metadata = sharedMetadata;
export const viewport = sharedViewport;

export default function PortugueseLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
