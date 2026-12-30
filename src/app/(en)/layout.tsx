import type { ReactNode } from "react";

import { inter, jetbrainsMono } from "@/lib/fonts";
import { sharedMetadata, sharedViewport } from "@/lib/metadata";
import "../globals.css";

// English root layout: /. Its <html lang> is "en" in the static HTML.
export const metadata = sharedMetadata;
export const viewport = sharedViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
