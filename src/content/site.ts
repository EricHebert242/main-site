// All the site's text lives here, in English and French, so you can update it
// without touching components. Technology names stay as they are in both languages.

export type Locale = "en" | "fr" | "pt" | "es";

export const locales: Locale[] = ["en", "fr", "pt", "es"];
export const defaultLocale: Locale = "en";

// Each language's name in its own language, for the language switch.
export const localeNames: Record<Locale, string> = {
  en: "English",
  fr: "Français",
  pt: "Português",
  es: "Español",
};

// BCP 47 tags for <html lang> and hreflang. Brazilian Portuguese and neutral Spanish.
export const localeTags: Record<Locale, string> = {
  en: "en",
  fr: "fr",
  pt: "pt-BR",
  es: "es",
};

// The URL path of each language's home page.
export const localePaths: Record<Locale, string> = {
  en: "/",
  fr: "/fr",
  pt: "/pt",
  es: "/es",
};

// Facts that are the same in every language.
export const site = {
  name: "Eric Hebert",
  url: "https://www.erichebert.com",
  location: "Montreal, Canada",
  github: {
    username: "EricHebert242",
    url: "https://github.com/EricHebert242",
  },
  // Shown in the Contact section. Leave empty to hide it.
  linkedin: "https://www.linkedin.com/in/eric-hebert-a0832b35a/" as string,
} as const;

export const navItems = [
  { id: "home", href: "home" },
  { id: "about", href: "about" },
  { id: "skills", href: "skills" },
  { id: "contact", href: "contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

// Layout for each skill group, in the same order as the groups in `copy`.
// The first group (`featured`) spans the full width.
export const skillLayout = [
  { icon: "layout", featured: true },
  { icon: "users", featured: false },
  { icon: "sparkles", featured: false },
  { icon: "server", featured: false },
  { icon: "shield", featured: false },
  { icon: "plug", featured: false },
  { icon: "cloud", featured: false },
  { icon: "tool", featured: false },
  { icon: "monitor", featured: false },
] as const;

export type SkillIcon = (typeof skillLayout)[number]["icon"];

const en = {
  role: "Team and tech lead",
  headline: "Team and tech lead · Full stack web developer",
  tagline:
    "I lead development teams and build modern web applications end to end, with a focus on the front end. Based in Montreal, Canada, working with colleagues around the world.",
  description:
    "Eric Hebert is a team and tech lead and full stack web developer based in Montreal, Canada, focused on the front end.",
  ui: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    menu: "Menu",
    languages: "Language",
    backToTop: "Eric Hebert, back to top",
  },
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    contact: "Contact",
  },
  hero: {
    cta: "Get in touch",
    github: "View GitHub",
    highlights: [
      {
        title: "Leadership",
        body: "Team leadership, technical direction, and mentoring.",
      },
      {
        title: "Front-end",
        body: "React, Next.js, TypeScript, and Tailwind CSS.",
      },
      {
        title: "Full stack",
        body: "APIs, authentication, payments, and deployment.",
      },
    ],
  },
  about: {
    label: "About",
    title: "About me",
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
    githubLabel: "GitHub",
  },
  skills: {
    label: "Skills",
    title: "What I work with",
    description: "Front-end first, with the full stack, security, and team leadership around it.",
    mainFocus: "Main focus",
    groups: [
      {
        title: "Front-end",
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
    ],
  },
  contact: {
    label: "Contact",
    title: "Let's work together",
    description:
      "Have a project, a role, or a question? Send me a message and I'll get back to you.",
    location: "Location",
    linkedinValue: "Profile",
  },
  form: {
    name: "Name",
    namePlaceholder: "Jane Smith",
    email: "Email",
    emailPlaceholder: "jane@company.com",
    message: "Message",
    messagePlaceholder: "Tell me about your project or role.",
    send: "Send message",
    sending: "Sending…",
    sentTitle: "Message sent",
    sentBody: "Thanks for reaching out. I'll get back to you soon.",
    sendAnother: "Send another message",
    notSetUp: "The contact form isn't set up yet. Reach me on GitHub in the meantime.",
    failed: "Your message couldn't be sent. Try again in a moment.",
    errors: {
      nameMin: "Enter your name.",
      nameMax: "Keep your name under 100 characters.",
      emailInvalid: "Enter a valid email address.",
      messageMin: "Write at least 10 characters.",
      messageMax: "Keep your message under 2,000 characters.",
    },
  },
  footer: {
    built: "Built with Next.js, TypeScript, and shadcn/ui",
  },
};

export type Copy = typeof en;

const fr: Copy = {
  role: "Responsable d'équipe et lead technique",
  headline: "Responsable d'équipe et lead technique · Développeur web full stack",
  tagline:
    "Je dirige des équipes de développement et je conçois des applications web modernes de bout en bout, avec un accent sur le front-end. Basé à Montréal, au Canada, je travaille avec des collègues partout dans le monde.",
  description:
    "Eric Hebert est responsable d'équipe, lead technique et développeur web full stack basé à Montréal, au Canada, spécialisé en front-end.",
  ui: {
    skipToContent: "Aller au contenu",
    openMenu: "Ouvrir le menu",
    menu: "Menu",
    languages: "Langue",
    backToTop: "Eric Hebert, retour en haut",
  },
  nav: {
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    contact: "Contact",
  },
  hero: {
    cta: "Me contacter",
    github: "Voir GitHub",
    highlights: [
      {
        title: "Leadership",
        body: "Direction d'équipe, orientation technique et mentorat.",
      },
      {
        title: "Front-end",
        body: "React, Next.js, TypeScript et Tailwind CSS.",
      },
      {
        title: "Full stack",
        body: "API, authentification, paiements et déploiement.",
      },
    ],
  },
  about: {
    label: "À propos",
    title: "À propos de moi",
    paragraphs: [
      "Je suis responsable d'équipe, lead technique et développeur web full stack. J'oriente la direction technique de mon équipe tout en restant impliqué dans le code, surtout côté front-end. Récemment, j'ai construit des applications Next.js full stack avec authentification, paiements et un tableau de bord d'analytique pour l'administration.",
      "Au fil de plus de 25 ans en génie logiciel, j'ai travaillé sur des plateformes de bureau, back-end et front-end, ce qui m'aide à prendre des décisions judicieuses sur toute la pile. Je suis habitué à travailler avec des collègues partout dans le monde. Je suis basé à Montréal, au Canada, et j'ai aussi travaillé au Royaume-Uni.",
    ],
    facts: [
      { label: "Nom", value: "Eric Hebert" },
      { label: "Rôle", value: "Responsable d'équipe et lead technique" },
      { label: "Expérience", value: "25+ ans" },
      { label: "Spécialité", value: "Front-end, web full stack" },
      { label: "Basé à", value: "Montréal, Canada" },
      { label: "A aussi travaillé", value: "Royaume-Uni" },
      { label: "Langues", value: "Français, anglais" },
    ],
    githubLabel: "GitHub",
  },
  skills: {
    label: "Compétences",
    title: "Technologies et compétences",
    description:
      "Front-end en priorité, avec le full stack, la sécurité et le leadership d'équipe autour.",
    mainFocus: "Priorité principale",
    groups: [
      {
        title: "Front-end",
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
          "Design adaptatif",
          "Applications web progressives",
        ],
      },
      {
        title: "Leadership",
        items: [
          "Direction d'équipe",
          "Orientation technique",
          "Mentorat",
          "Revues de code",
          "Livraison agile",
          "Collaboration à distance",
        ],
      },
      {
        title: "Développement assisté par IA",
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
        title: "Back-end et données",
        items: [
          "Node.js",
          "C#",
          "PostgreSQL",
          "SQL Server",
          "SQLite",
          "Prisma",
          "Redis (Upstash)",
          "API REST",
          "Express",
          "MongoDB",
          "Mongoose",
        ],
      },
      {
        title: "Authentification et sécurité",
        items: [
          "Auth.js (NextAuth)",
          "Passport.js",
          "OAuth (Google)",
          "2FA / TOTP",
          "Accès par rôle",
          "Hachage de mots de passe (bcrypt)",
          "Limitation de débit",
        ],
      },
      {
        title: "Intégrations",
        items: [
          "Stripe",
          "Webhooks Stripe",
          "Resend",
          "Web3Forms",
          "SendGrid",
          "Nodemailer",
          "Google Analytics 4",
          "GA Data API",
          "API Google Maps et géocodage",
        ],
      },
      {
        title: "Infonuagique et hébergement",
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
        title: "Tests et outils",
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
        title: "Bureau",
        items: [
          "C++",
          "C#",
          ".NET (depuis la version bêta)",
          "Managed C++",
          "MFC",
          "ATL / COM",
          "Visual Basic",
          "CefSharp",
          "Chromium",
          "Systèmes d'agents",
          "Systèmes de règles métier (réseaux Rete)",
        ],
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Travaillons ensemble",
    description:
      "Un projet, un poste ou une question? Envoyez-moi un message et je vous répondrai.",
    location: "Lieu",
    linkedinValue: "Profil",
  },
  form: {
    name: "Nom",
    namePlaceholder: "Jeanne Tremblay",
    email: "Courriel",
    emailPlaceholder: "jeanne@entreprise.com",
    message: "Message",
    messagePlaceholder: "Parlez-moi de votre projet ou du poste.",
    send: "Envoyer le message",
    sending: "Envoi en cours…",
    sentTitle: "Message envoyé",
    sentBody: "Merci de m'avoir écrit. Je vous répondrai bientôt.",
    sendAnother: "Envoyer un autre message",
    notSetUp:
      "Le formulaire de contact n'est pas encore configuré. Vous pouvez me joindre sur GitHub en attendant.",
    failed: "Votre message n'a pas pu être envoyé. Réessayez dans un moment.",
    errors: {
      nameMin: "Entrez votre nom.",
      nameMax: "Gardez votre nom sous 100 caractères.",
      emailInvalid: "Entrez une adresse courriel valide.",
      messageMin: "Écrivez au moins 10 caractères.",
      messageMax: "Gardez votre message sous 2 000 caractères.",
    },
  },
  footer: {
    built: "Construit avec Next.js, TypeScript et shadcn/ui",
  },
};

const pt: Copy = {
  role: "Líder de equipe e líder técnico",
  headline: "Líder de equipe e líder técnico · Desenvolvedor web full stack",
  tagline:
    "Lidero equipes de desenvolvimento e construo aplicações web modernas de ponta a ponta, com foco no front-end. Baseado em Montreal, Canadá, trabalho com colegas do mundo todo.",
  description:
    "Eric Hebert é líder de equipe, líder técnico e desenvolvedor web full stack baseado em Montreal, Canadá, com foco no front-end.",
  ui: {
    skipToContent: "Ir para o conteúdo",
    openMenu: "Abrir menu",
    menu: "Menu",
    languages: "Idioma",
    backToTop: "Eric Hebert, voltar ao topo",
  },
  nav: {
    home: "Início",
    about: "Sobre",
    skills: "Habilidades",
    contact: "Contato",
  },
  hero: {
    cta: "Entre em contato",
    github: "Ver GitHub",
    highlights: [
      {
        title: "Liderança",
        body: "Liderança de equipe, direção técnica e mentoria.",
      },
      {
        title: "Front-end",
        body: "React, Next.js, TypeScript e Tailwind CSS.",
      },
      {
        title: "Full stack",
        body: "APIs, autenticação, pagamentos e implantação.",
      },
    ],
  },
  about: {
    label: "Sobre",
    title: "Sobre mim",
    paragraphs: [
      "Sou líder de equipe, líder técnico e desenvolvedor web full stack. Guio a direção técnica da minha equipe e continuo mão na massa no código, principalmente no front-end. Recentemente criei aplicações Next.js full stack com autenticação, pagamentos e um painel de análises administrativo.",
      "Ao longo de mais de 25 anos em engenharia de software, trabalhei com plataformas de desktop, back-end e front-end, o que me ajuda a tomar boas decisões em toda a pilha. Estou acostumado a trabalhar com colegas do mundo todo. Moro em Montreal, Canadá, e também trabalhei no Reino Unido.",
    ],
    facts: [
      { label: "Nome", value: "Eric Hebert" },
      { label: "Função", value: "Líder de equipe e líder técnico" },
      { label: "Experiência", value: "25+ anos" },
      { label: "Foco", value: "Front-end, web full stack" },
      { label: "Baseado em", value: "Montreal, Canadá" },
      { label: "Também trabalhou em", value: "Reino Unido" },
      { label: "Idiomas", value: "Francês, inglês" },
    ],
    githubLabel: "GitHub",
  },
  skills: {
    label: "Habilidades",
    title: "Tecnologias e competências",
    description:
      "Front-end em primeiro lugar, com full stack, segurança e liderança de equipe em volta.",
    mainFocus: "Foco principal",
    groups: [
      {
        title: "Front-end",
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
          "Design responsivo",
          "Aplicações web progressivas",
        ],
      },
      {
        title: "Liderança",
        items: [
          "Liderança de equipe",
          "Direção técnica",
          "Mentoria",
          "Revisões de código",
          "Entrega ágil",
          "Colaboração remota",
        ],
      },
      {
        title: "Desenvolvimento assistido por IA",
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
        title: "Back-end e dados",
        items: [
          "Node.js",
          "C#",
          "PostgreSQL",
          "SQL Server",
          "SQLite",
          "Prisma",
          "Redis (Upstash)",
          "APIs REST",
          "Express",
          "MongoDB",
          "Mongoose",
        ],
      },
      {
        title: "Autenticação e segurança",
        items: [
          "Auth.js (NextAuth)",
          "Passport.js",
          "OAuth (Google)",
          "2FA / TOTP",
          "Controle de acesso por função",
          "Hash de senhas (bcrypt)",
          "Limitação de taxa",
        ],
      },
      {
        title: "Integrações",
        items: [
          "Stripe",
          "Webhooks do Stripe",
          "Resend",
          "Web3Forms",
          "SendGrid",
          "Nodemailer",
          "Google Analytics 4",
          "GA Data API",
          "APIs do Google Maps e geocodificação",
        ],
      },
      {
        title: "Nuvem e hospedagem",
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
        title: "Testes e ferramentas",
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
        items: [
          "C++",
          "C#",
          ".NET (desde a beta)",
          "Managed C++",
          "MFC",
          "ATL / COM",
          "Visual Basic",
          "CefSharp",
          "Chromium",
          "Sistemas de agentes",
          "Sistemas de regras de negócio (redes Rete)",
        ],
      },
    ],
  },
  contact: {
    label: "Contato",
    title: "Vamos trabalhar juntos",
    description: "Tem um projeto, uma vaga ou uma dúvida? Envie uma mensagem e eu respondo.",
    location: "Localização",
    linkedinValue: "Perfil",
  },
  form: {
    name: "Nome",
    namePlaceholder: "Maria Silva",
    email: "E-mail",
    emailPlaceholder: "maria@empresa.com",
    message: "Mensagem",
    messagePlaceholder: "Conte-me sobre seu projeto ou vaga.",
    send: "Enviar mensagem",
    sending: "Enviando…",
    sentTitle: "Mensagem enviada",
    sentBody: "Obrigado pelo contato. Eu respondo em breve.",
    sendAnother: "Enviar outra mensagem",
    notSetUp:
      "O formulário de contato ainda não está configurado. Enquanto isso, você pode me encontrar no GitHub.",
    failed: "Não foi possível enviar sua mensagem. Tente novamente em instantes.",
    errors: {
      nameMin: "Digite seu nome.",
      nameMax: "Mantenha seu nome com menos de 100 caracteres.",
      emailInvalid: "Digite um e-mail válido.",
      messageMin: "Escreva pelo menos 10 caracteres.",
      messageMax: "Mantenha sua mensagem com menos de 2.000 caracteres.",
    },
  },
  footer: {
    built: "Construído com Next.js, TypeScript e shadcn/ui",
  },
};

const es: Copy = {
  role: "Líder de equipo y tech lead",
  headline: "Líder de equipo y tech lead · Desarrollador web full stack",
  tagline:
    "Lidero equipos de desarrollo y construyo aplicaciones web modernas de principio a fin, con foco en el front-end. Basado en Montreal, Canadá, trabajo con colegas de todo el mundo.",
  description:
    "Eric Hebert es líder de equipo, tech lead y desarrollador web full stack basado en Montreal, Canadá, con foco en el front-end.",
  ui: {
    skipToContent: "Ir al contenido",
    openMenu: "Abrir menú",
    menu: "Menú",
    languages: "Idioma",
    backToTop: "Eric Hebert, volver arriba",
  },
  nav: {
    home: "Inicio",
    about: "Sobre mí",
    skills: "Habilidades",
    contact: "Contacto",
  },
  hero: {
    cta: "Contáctame",
    github: "Ver GitHub",
    highlights: [
      {
        title: "Liderazgo",
        body: "Liderazgo de equipos, dirección técnica y mentoría.",
      },
      {
        title: "Front-end",
        body: "React, Next.js, TypeScript y Tailwind CSS.",
      },
      {
        title: "Full stack",
        body: "APIs, autenticación, pagos y despliegue.",
      },
    ],
  },
  about: {
    label: "Sobre mí",
    title: "Sobre mí",
    paragraphs: [
      "Soy líder de equipo, tech lead y desarrollador web full stack. Dirijo la orientación técnica de mi equipo sin dejar de participar en el código, principalmente en el front-end. Recientemente he creado aplicaciones Next.js full stack con autenticación, pagos y un panel de análisis para administración.",
      "A lo largo de más de 25 años en ingeniería de software, he trabajado en plataformas de escritorio, back-end y front-end, lo que me ayuda a tomar buenas decisiones en toda la pila. Estoy acostumbrado a trabajar con colegas de todo el mundo. Vivo en Montreal, Canadá, y también he trabajado en el Reino Unido.",
    ],
    facts: [
      { label: "Nombre", value: "Eric Hebert" },
      { label: "Cargo", value: "Líder de equipo y tech lead" },
      { label: "Experiencia", value: "25+ años" },
      { label: "Enfoque", value: "Front-end, web full stack" },
      { label: "Basado en", value: "Montreal, Canadá" },
      { label: "También trabajó en", value: "Reino Unido" },
      { label: "Idiomas", value: "Francés, inglés" },
    ],
    githubLabel: "GitHub",
  },
  skills: {
    label: "Habilidades",
    title: "Tecnologías y competencias",
    description: "Front-end primero, con full stack, seguridad y liderazgo de equipos alrededor.",
    mainFocus: "Enfoque principal",
    groups: [
      {
        title: "Front-end",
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
          "Diseño adaptable",
          "Aplicaciones web progresivas",
        ],
      },
      {
        title: "Liderazgo",
        items: [
          "Liderazgo de equipos",
          "Dirección técnica",
          "Mentoría",
          "Revisiones de código",
          "Entrega ágil",
          "Colaboración remota",
        ],
      },
      {
        title: "Desarrollo asistido por IA",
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
        title: "Back-end y datos",
        items: [
          "Node.js",
          "C#",
          "PostgreSQL",
          "SQL Server",
          "SQLite",
          "Prisma",
          "Redis (Upstash)",
          "APIs REST",
          "Express",
          "MongoDB",
          "Mongoose",
        ],
      },
      {
        title: "Autenticación y seguridad",
        items: [
          "Auth.js (NextAuth)",
          "Passport.js",
          "OAuth (Google)",
          "2FA / TOTP",
          "Acceso por roles",
          "Hash de contraseñas (bcrypt)",
          "Limitación de tasa",
        ],
      },
      {
        title: "Integraciones",
        items: [
          "Stripe",
          "Webhooks de Stripe",
          "Resend",
          "Web3Forms",
          "SendGrid",
          "Nodemailer",
          "Google Analytics 4",
          "GA Data API",
          "API de Google Maps y geocodificación",
        ],
      },
      {
        title: "Nube y hosting",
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
        title: "Pruebas y herramientas",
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
        title: "Escritorio",
        items: [
          "C++",
          "C#",
          ".NET (desde la beta)",
          "Managed C++",
          "MFC",
          "ATL / COM",
          "Visual Basic",
          "CefSharp",
          "Chromium",
          "Sistemas de agentes",
          "Sistemas de reglas de negocio (redes Rete)",
        ],
      },
    ],
  },
  contact: {
    label: "Contacto",
    title: "Trabajemos juntos",
    description: "¿Un proyecto, un puesto o una pregunta? Envíame un mensaje y te responderé.",
    location: "Ubicación",
    linkedinValue: "Perfil",
  },
  form: {
    name: "Nombre",
    namePlaceholder: "María López",
    email: "Correo electrónico",
    emailPlaceholder: "maria@empresa.com",
    message: "Mensaje",
    messagePlaceholder: "Cuéntame sobre tu proyecto o puesto.",
    send: "Enviar mensaje",
    sending: "Enviando…",
    sentTitle: "Mensaje enviado",
    sentBody: "Gracias por escribirme. Te responderé pronto.",
    sendAnother: "Enviar otro mensaje",
    notSetUp:
      "El formulario de contacto aún no está configurado. Mientras tanto, puedes escribirme en GitHub.",
    failed: "No se pudo enviar tu mensaje. Inténtalo de nuevo en un momento.",
    errors: {
      nameMin: "Escribe tu nombre.",
      nameMax: "Mantén tu nombre por debajo de 100 caracteres.",
      emailInvalid: "Escribe un correo electrónico válido.",
      messageMin: "Escribe al menos 10 caracteres.",
      messageMax: "Mantén tu mensaje por debajo de 2000 caracteres.",
    },
  },
  footer: {
    built: "Creado con Next.js, TypeScript y shadcn/ui",
  },
};

export const copy: Record<Locale, Copy> = { en, fr, pt, es };
