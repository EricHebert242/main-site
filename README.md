# erichebert.com

Personal site of Eric Hebert, senior software developer.

Built with Next.js (App Router, static export), React, TypeScript, Tailwind CSS v4, and shadcn/ui.
The theme is "Graphite blueprint": dark slate, Inter and JetBrains Mono, and one electric-blue accent.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script              | What it does                                                |
| ------------------- | ----------------------------------------------------------- |
| `npm run dev`       | Starts the dev server with hot reload                       |
| `npm run build`     | Builds the static site into `out/`                          |
| `npm test`          | Runs the Vitest tests once (`npm run test:watch` to watch)  |
| `npm run lint`      | Runs ESLint                                                 |
| `npm run typecheck` | Generates Next.js route types and runs the TypeScript check |
| `npm run format`    | Formats the code with Prettier (sorts Tailwind classes too) |

## Editing content

All text lives in [`src/content/site.ts`](src/content/site.ts): name, tagline, About facts, skill
groups, and contact links. Add a LinkedIn URL there to show it in the Contact section.

## Contact form

The site is static, so the contact form sends messages through [Web3Forms](https://web3forms.com),
which emails them to you.

1. Create a free access key at web3forms.com with the email address that should receive messages.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY`.
3. Set the same variable on your host before building.

Without a key, the form still validates input but tells visitors it isn't set up yet.

## Project structure

```
src/
  app/            layout (fonts, metadata), page, global theme CSS
  components/
    sections/     hero, about, skills, contact
    ui/           shadcn/ui components (generated, edit with care)
  content/        site text
  hooks/          active-section tracking for the header
  lib/            utilities and the contact form schema
```

## Deploying

`npm run build` writes a plain HTML/CSS/JS site to `out/`, which any static host can serve
(GitHub Pages, Netlify, Cloudflare Pages, Vercel).

The `docs/` folder holds the build of the previous webpack site and is not used by this project.
