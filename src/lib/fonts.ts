import { Inter, JetBrains_Mono } from "next/font/google";

// next/font downloads the fonts at build time and serves them with the site,
// so visitors' browsers never call Google Fonts.
export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});
