/**
 * FAQ Data
 * Frequently asked questions for SEO and user reference
 */

export interface FAQ {
  question: string;
  answer: string;
  category: "general" | "services" | "process" | "pricing" | "technical";
}

export const faqs: FAQ[] = [
  {
    question: "What services does SYNHA Technologies offer?",
    answer: "SYNHA Technologies offers six core services: Website Development (marketing sites, e-commerce, landing pages), WhatsApp Automation (chatbots, CRM integration, broadcasts), Full-Stack Applications (SaaS platforms, custom web apps), AI Integration (LLM-powered tools, RAG pipelines), Google My Business Optimization (local SEO, profile management), and Digital ID Cards (QR-enabled verifiable IDs delivered via WhatsApp or email).",
    category: "services",
  },
  {
    question: "Where is SYNHA Technologies located?",
    answer: "SYNHA Technologies is based in Chennai, Tamil Nadu, India. We serve clients across Tamil Nadu — including Coimbatore, Madurai, Trichy, Salem, and Tirunelveli — as well as pan-India and internationally, working fully remote.",
    category: "general",
  },
  {
    question: "How long does it take to build a website?",
    answer: "A typical website project takes 2-4 weeks from kickoff to launch. This includes discovery, design reviews, development, and deployment. Complex e-commerce or custom applications may take longer depending on requirements.",
    category: "process",
  },
  {
    question: "Do you offer WhatsApp Business API integration?",
    answer: "Yes, we specialize in WhatsApp Business API integration. We build custom chatbots, automated workflows, CRM integrations, and broadcast campaigns. We handle the entire setup including API access, verification, and compliance.",
    category: "services",
  },
  {
    question: "What is the typical cost of your services?",
    answer: "We work on fixed-price projects with clear deliverables and timelines. Costs vary based on project scope: websites typically start from ₹50,000, WhatsApp automations from ₹40,000, and full-stack applications from ₹1,50,000. Contact us for a detailed quote tailored to your specific needs.",
    category: "pricing",
  },
  {
    question: "Can you integrate AI into our existing product?",
    answer: "Yes, we specialize in AI integration for existing products. We can add LLM-powered features, build RAG pipelines for your private data, create AI chatbots, and automate workflows using AI. We work with OpenAI, Google Gemini, Claude, and other models.",
    category: "technical",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Yes, we offer ongoing support and maintenance. We provide documentation and training at launch, and can continue with monthly retainers for updates, monitoring, and enhancements. We also offer emergency support packages.",
    category: "process",
  },
  {
    question: "What technology stack do you use?",
    answer: "We use modern, production-tested technologies: React and Next.js for frontend, Node.js and Python for backend, PostgreSQL and MongoDB for databases, and Vercel or AWS for hosting. We choose technologies based on your specific requirements and long-term maintainability.",
    category: "technical",
  },
  {
    question: "How does Google My Business optimization work?",
    answer: "We handle complete GMB optimization: profile setup and verification, category and keyword optimization, photo uploads, weekly posts, review management, and competitor analysis. This improves your visibility in local Google searches and Google Maps.",
    category: "services",
  },
  {
    question: "Do you work with startups or only established businesses?",
    answer: "We work with both startups and established businesses. Many of our clients are early-stage startups that need to move fast. We offer flexible engagement models and pricing suitable for different company stages.",
    category: "general",
  },
  {
    question: "Can you build mobile apps?",
    answer: "We specialize in web applications and progressive web apps (PWAs) that work excellently on mobile devices. For native mobile apps, we can recommend trusted partners or build hybrid solutions using React Native.",
    category: "technical",
  },
  {
    question: "What makes SYNHA Technologies different from other agencies?",
    answer: "We're a small, senior team with no middle management layer. You work directly with developers and designers. We focus on shipping fast with high quality, use modern technology stacks, and provide transparent communication throughout the project.",
    category: "general",
  },
  {
    question: "Do you offer free consultations?",
    answer: "Yes, we offer a free initial consultation to understand your requirements, discuss technical approach, and provide a detailed proposal with timeline and fixed pricing. No obligation required.",
    category: "pricing",
  },
  {
    question: "How do I get started with a project?",
    answer: "Contact us via our website contact form, email (synhatech@gmail.com), or WhatsApp (+91 98840 12345). We'll schedule a discovery call, discuss your needs, and provide a detailed proposal within 2-3 business days.",
    category: "process",
  },
  {
    question: "What are Digital ID Cards and who are they for?",
    answer: "Digital ID Cards are QR-enabled, branded identity cards for staff, students, members, or event attendees. Each card is verifiable — anyone who scans the QR sees a live profile page. They're delivered instantly via WhatsApp or email, no app needed. Ideal for schools, clinics, corporates, NGOs, and membership-based organisations.",
    category: "services",
  },
  {
    question: "How long does it take to set up Digital ID Cards for our organisation?",
    answer: "A standard Digital ID Card rollout takes 5–7 business days: we design the card template to your brand, set up the QR verification system, and bulk-generate cards for your roster. Updates to any card reflect instantly — no reprints required. Pricing starts from ₹15,000 for up to 100 cards.",
    category: "services",
  },
];

/**
 * Get FAQs by category
 */
export const getFAQsByCategory = (category: FAQ["category"]): FAQ[] => {
  return faqs.filter((faq) => faq.category === category);
};

/**
 * Get all FAQ categories
 */
export const getFAQCategories = (): FAQ["category"][] => {
  return ["general", "services", "process", "pricing", "technical"];
};
