export interface ServiceSummary {
  id: string;
  no: string;
  title: string;
  desc: string;
}

export interface ServiceDetail {
  id: string;
  no: string;
  pain: string;
  painSub: string;
  name: string;
  tagline: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  accent: string;
  bg: string;
  darkBg: string;
}

export const services: ServiceDetail[] = [
  {
    id: "website",
    no: "01",
    pain: "Nobody can find us online.",
    painSub: "Your business exists — but Google doesn't know it.",
    name: "Website Development",
    tagline: "Your storefront, engineered for the internet.",
    description:
      "We design and build fast, beautiful websites that rank on Google, convert visitors into customers, and make your brand impossible to ignore.",
    deliverables: [
      "Custom design — no templates, no compromises",
      "Mobile-first, blazing-fast performance",
      "SEO foundations built in from day one",
      "CMS so you can update content yourself",
      "Analytics and conversion tracking",
    ],
    idealFor: "Businesses, freelancers, restaurants, clinics, startups.",
    accent: "hsl(16, 100%, 50%)",
    bg: "hsl(16, 100%, 97%)",
    darkBg: "hsl(16, 30%, 8%)",
  },
  {
    id: "whatsapp",
    no: "02",
    pain: "We're drowning in customer messages.",
    painSub: "Same questions, 100 times a day. Your team is exhausted.",
    name: "WhatsApp Automation",
    tagline: "Your 24/7 salesperson that never sleeps.",
    description:
      "We build WhatsApp chatbots and automation flows that handle enquiries, send order updates, capture leads, and run broadcasts — so your team focuses on what matters.",
    deliverables: [
      "WhatsApp Business API setup & verification",
      "Custom chatbot flows for your use case",
      "Lead capture and CRM integration",
      "Automated order confirmations & reminders",
      "Broadcast campaigns with analytics",
    ],
    idealFor: "Restaurants, e-commerce, clinics, service businesses.",
    accent: "hsl(142, 70%, 40%)",
    bg: "hsl(142, 60%, 97%)",
    darkBg: "hsl(142, 30%, 7%)",
  },
  {
    id: "fullstack",
    no: "03",
    pain: "We need an app but can't afford a big team.",
    painSub: "The idea is ready. The budget isn't unlimited. Time is short.",
    name: "Full-Stack Applications",
    tagline: "Production-quality software, shipped in weeks.",
    description:
      "We design and build custom web applications — SaaS platforms, internal dashboards, booking systems — with a modern stack, type-safe end to end, and built to scale.",
    deliverables: [
      "Product scoping and technical architecture",
      "UI/UX design tailored to your users",
      "Frontend (React / Next.js) + Backend (Node.js / Python)",
      "Database design, auth, and API integrations",
      "Deployment, monitoring, and handover",
    ],
    idealFor: "Startups, SaaS founders, businesses with custom workflow needs.",
    accent: "hsl(220, 90%, 55%)",
    bg: "hsl(220, 100%, 97%)",
    darkBg: "hsl(220, 30%, 8%)",
  },
  {
    id: "ai",
    no: "04",
    pain: "We're doing manually what a machine should do.",
    painSub: "Repetitive work is killing your team's time and morale.",
    name: "AI Integration",
    tagline: "Intelligent automation woven into your workflow.",
    description:
      "We integrate LLMs, build RAG pipelines, and create AI-powered tools that automate your repetitive processes, answer customer questions, and surface insights from your data.",
    deliverables: [
      "AI strategy consultation for your business",
      "LLM integration (OpenAI, Gemini, custom models)",
      "RAG pipelines for your private knowledge base",
      "AI chatbots for customer support or internal use",
      "Workflow automation with AI decision-making",
    ],
    idealFor: "Any business ready to stop doing manually what a machine can do.",
    accent: "hsl(270, 80%, 55%)",
    bg: "hsl(270, 100%, 97%)",
    darkBg: "hsl(270, 30%, 8%)",
  },
  {
    id: "gmb",
    no: "05",
    pain: "People nearby don't know we exist.",
    painSub: "Competitors with worse service show up first on Google Maps.",
    name: "Google My Business",
    tagline: "Own your neighbourhood's search results.",
    description:
      "We set up, optimise, and manage your Google Business Profile so you rank higher in local searches, collect more reviews, and drive more walk-ins and calls.",
    deliverables: [
      "GMB profile setup and verification",
      "Category, keyword & service optimisation",
      "Weekly Google Posts to stay active",
      "Review strategy and response management",
      "Monthly reporting on search visibility & calls",
    ],
    idealFor: "Local shops, clinics, salons, restaurants, service providers.",
    accent: "hsl(35, 100%, 48%)",
    bg: "hsl(35, 100%, 97%)",
    darkBg: "hsl(35, 30%, 7%)",
  },
  {
    id: "digital-id",
    no: "06",
    pain: "Our staff IDs are paper, plastic, or just missing.",
    painSub: "Printing cards is slow, expensive, and impossible to revoke. Lost cards stay lost.",
    name: "Digital ID Cards",
    tagline: "Identity that lives in your pocket, not your printer.",
    description:
      "We design and build smart digital ID card systems — QR-enabled, verifiable, and delivered instantly via WhatsApp or email. Works for employees, students, events, and membership programmes.",
    deliverables: [
      "Custom-branded digital ID card design",
      "QR code with real-time verification portal",
      "Bulk generation and instant WhatsApp / email delivery",
      "Admin dashboard — issue, revoke, and update cards",
      "Expiry management and renewal reminders",
    ],
    idealFor: "Schools, corporates, event organisers, clinics, membership clubs.",
    accent: "hsl(16, 80%, 52%)",
    bg: "hsl(16, 60%, 97%)",
    darkBg: "hsl(16, 30%, 7%)",
  },
];

export const serviceSummaries: ServiceSummary[] = [
  {
    id: "website",
    no: "01",
    title: "Websites",
    desc: "Marketing sites, landing pages, and bespoke storefronts engineered for speed, search, and conversion.",
  },
  {
    id: "whatsapp",
    no: "02",
    title: "WhatsApp Automations",
    desc: "Chatbots, broadcast, and CRM-connected flows on the WhatsApp Business API — built for scale and compliance.",
  },
  {
    id: "fullstack",
    no: "03",
    title: "Full-Stack Applications",
    desc: "Custom SaaS, internal tools, and dashboards. Modern stack, type-safe end to end, shipped in weeks not quarters.",
  },
  {
    id: "ai",
    no: "04",
    title: "AI Integrations",
    desc: "LLM-powered chat, RAG pipelines, and agentic workflows woven into your existing product and operations.",
  },
  {
    id: "gmb",
    no: "05",
    title: "Google My Business",
    desc: "GMB onboarding, profile setup, and ongoing optimization — regular posts, reviews, and listings management to keep you visible in local search.",
  },
  {
    id: "digital-id",
    no: "06",
    title: "Digital ID Cards",
    desc: "QR-enabled digital ID cards for staff, students, and members — branded, verifiable, and delivered instantly via WhatsApp or email.",
  },
];
