import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes a plain HTML/CSS/JS site to `out/`,
  // which any static host (GitHub Pages, Netlify, Cloudflare Pages...) can serve.
  // Cache Components and Partial Prefetching are not supported with a static export.
  output: "export",
  images: { unoptimized: true },
  // Lets a phone on your Wi-Fi use the dev server at http://10.0.0.178:3000.
  // Dev server only; it has no effect on `next build`. Update it if your PC's
  // local IP address changes.
  allowedDevOrigins: ["10.0.0.178"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
