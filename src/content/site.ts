// All the site's text lives here, so you can update it without touching components.

export const site = {
  name: "Eric Hebert",
  role: "Team and tech lead",
  // Shown under your name in the hero.
  headline: "Team and tech lead · Full stack web developer",
  url: "https://www.erichebert.com",
  description:
    "Eric Hebert is a team and tech lead and full stack web developer based in Montreal, Canada, focused on the front end.",
  tagline:
    "I lead development teams and build modern web applications end to end, with a focus on the front end. Based in Montreal, Canada, working with colleagues around the world.",
  location: "Montreal, Canada",
  github: {
    username: "EricHebert242",
    url: "https://github.com/EricHebert242",
  },
  // Shown in the Contact section. Leave empty to hide it.
  linkedin: "https://www.linkedin.com/in/eric-hebert-a0832b35a/" as string,
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

export const about = {
  paragraphs: [
    "I'm a team and tech lead and a full stack web developer. I guide my team's technical direction while staying hands-on in the code, mostly on the front end. Most recently I've built full stack Next.js apps with authentication, payments, and an admin analytics dashboard.",
    "Across 25+ years of software engineering, I've worked on desktop, back-end, and front-end platforms, which helps me make sound decisions across the whole stack. I'm used to working with colleagues around the world. I'm based in Montreal, Canada, and I've also worked in the United Kingdom.",
  ],
  facts: [
    { label: "Name", value: "Eric Hebert" },
    { label: "Role", value: "Team and tech lead" },
    { label: "Experience", value: "25+ years" },
    { label: "Focus", value: "Front-end, full stack web" },
    { label: "Based in", value: "Montreal, Canada" },
    { label: "Also worked in", value: "United Kingdom" },
    { label: "Languages", value: "French, English" },
  ],
} as const;

// Ordered by priority: the first group (`featured`) spans the full width.
// Leadership items are a starting point; adjust them to match how you lead.
export const skillGroups = [
  {
    title: "Front-end",
    icon: "layout",
    featured: true,
    items: [
      "TypeScript",
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Radix UI",
      "Figma",
      "Zustand",
      "Redux",
      "Immer",
      "React Router",
      "React Hook Form",
      "Zod",
      "Axios",
      "HTML",
      "CSS",
      "SCSS",
      "Responsive design",
      "Progressive web apps",
    ],
  },
  {
    title: "Leadership",
    icon: "users",
    featured: false,
    items: [
      "Team leadership",
      "Technical direction",
      "Mentoring",
      "Code reviews",
      "Agile delivery",
      "Remote collaboration",
    ],
  },
  {
    title: "AI-assisted development",
    icon: "sparkles",
    featured: false,
    items: [
      "Claude Code",
      "Claude Desktop",
      "Augment Code",
      "GitHub Copilot",
      "v0 by Vercel",
      "MCP (Model Context Protocol)",
      "Agent Skills",
    ],
  },
  {
    title: "Back-end and data",
    icon: "server",
    featured: false,
    items: [
      "Node.js",
      "C#",
      "PostgreSQL",
      "SQL Server",
      "SQLite",
      "Prisma",
      "Redis (Upstash)",
      "REST APIs",
      "Express",
      "MongoDB",
      "Mongoose",
    ],
  },
  {
    title: "Auth and security",
    icon: "shield",
    featured: false,
    items: [
      "Auth.js (NextAuth)",
      "Passport.js",
      "OAuth (Google)",
      "2FA / TOTP",
      "Role-based access",
      "Password hashing (bcrypt)",
      "Rate limiting",
    ],
  },
  {
    title: "Integrations",
    icon: "plug",
    featured: false,
    items: [
      "Stripe",
      "Stripe webhooks",
      "Resend",
      "Web3Forms",
      "SendGrid",
      "Nodemailer",
      "Google Analytics 4",
      "GA Data API",
      "Google Maps and Geocoding APIs",
    ],
  },
  {
    title: "Cloud and hosting",
    icon: "cloud",
    featured: false,
    items: [
      "Vercel",
      "Vercel Blob",
      "Vercel KV",
      "Vercel Cron Jobs",
      "Sharp",
      "AWS",
      "Azure",
      "Netlify",
      "Heroku",
    ],
  },
  {
    title: "Testing and tooling",
    icon: "tool",
    featured: false,
    items: [
      "Jest",
      "Vitest",
      "ESLint",
      "Prettier",
      "Git",
      "GitHub",
      "pnpm",
      "npm",
      "Yarn",
      "Webpack",
      "Babel",
      "PostCSS",
    ],
  },
  {
    title: "Desktop",
    icon: "monitor",
    featured: false,
    items: [
      "C++",
      "C#",
      ".NET (since beta)",
      "Managed C++",
      "MFC",
      "ATL / COM",
      "Visual Basic",
      "CefSharp",
      "Chromium",
      "Agent systems",
      "Business rule systems (Rete networks)",
    ],
  },
] as const;
