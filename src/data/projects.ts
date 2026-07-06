export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  year: string;
  client: string;
  description: string;
  challenge: string;
  approach: string;
  outcome: string;
  outcomeStat: string;
  coverImage: string;
  images: string[];
}

export const projects: Project[] = [
  {
    id: "atlas-commerce",
    title: "Atlas Commerce",
    category: "Website",
    tags: ["WEBSITE", "E-COMMERCE"],
    year: "2025",
    client: "Atlas & Co.",
    description:
      "A high-conversion storefront for a Chennai-based homeware brand. Custom design system, headless CMS, and a checkout flow tuned to sub-2-second LCP across India.",
    challenge:
      "Atlas & Co. were running on a legacy Shopify theme that loaded in 6+ seconds on 4G. Their bounce rate at checkout was above 70% and the brand had outgrown the template — they needed a site that felt as premium as their products.",
    approach:
      "We built a headless storefront with a custom React front-end on top of Shopify's Storefront API. Every image was delivered via a CDN with next-gen formats, the checkout flow was reduced to two steps, and the design system matched the brand's editorial aesthetic exactly.",
    outcome: "Sub-2s LCP achieved across all major Indian networks. Conversion rate up 34% in the first 60 days post-launch.",
    outcomeStat: "+34% conversion",
    coverImage: "https://picsum.photos/seed/atlas-commerce/1200/800",
    images: [
      "https://picsum.photos/seed/atlas-detail1/1200/800",
      "https://picsum.photos/seed/atlas-detail2/1200/600",
    ],
  },
  {
    id: "leadloop-whatsapp",
    title: "LeadLoop",
    category: "WhatsApp Automation",
    tags: ["WHATSAPP", "AUTOMATION"],
    year: "2025",
    client: "Northstar Realty",
    description:
      "End-to-end WhatsApp Business API automation that qualifies real-estate leads, books site visits, and hands warm prospects to sales — cutting response time from hours to seconds.",
    challenge:
      "Northstar's sales team was manually responding to enquiries from three different platforms — Instagram DMs, a web form, and a property portal — with an average first response time of 4 hours. Hot leads were going cold before anyone picked up the phone.",
    approach:
      "We unified all inbound channels into a single WhatsApp Business API flow. A qualification bot gathered budget, location preference, and timeline, then scored leads and routed warm ones directly to the right agent with a pre-filled context card. Calendar integration handled site visit scheduling without human involvement.",
    outcome: "Response time cut from 4 hours to under 30 seconds. 3× more site visits booked in month one.",
    outcomeStat: "4h → 30s response",
    coverImage: "https://picsum.photos/seed/leadloop-wa/1200/800",
    images: [
      "https://picsum.photos/seed/leadloop-flow/1200/800",
      "https://picsum.photos/seed/leadloop-dash/1200/600",
    ],
  },
  {
    id: "ledger-platform",
    title: "Ledger Platform",
    category: "Full-Stack App",
    tags: ["FULL-STACK", "SAAS"],
    year: "2025",
    client: "Ledger Finance",
    description:
      "A multi-tenant finance dashboard built end-to-end: React + TypeScript front-end, Postgres data layer, role-based access, and realtime reconciliation for ops teams.",
    challenge:
      "Ledger's ops team of 50 was juggling three disconnected tools — a spreadsheet for reconciliation, a third-party portal for reporting, and an internal wiki for audit trails. Month-end close took two full days and errors were a regular occurrence.",
    approach:
      "We designed a single multi-tenant platform with role-based views for ops, finance, and management. Reconciliation logic was codified as automated rules that ran on each transaction batch, surfacing exceptions rather than requiring line-by-line review. The audit trail was baked into the data model from day one.",
    outcome: "Replaced 3 separate internal tools. Reconciliation time down from 2 days to 4 hours for a 50-person ops team.",
    outcomeStat: "3 tools → 1 platform",
    coverImage: "https://picsum.photos/seed/ledger-finance/1200/800",
    images: [
      "https://picsum.photos/seed/ledger-charts/1200/800",
      "https://picsum.photos/seed/ledger-table/1200/600",
    ],
  },
  {
    id: "muse-ai-assistant",
    title: "Muse Assistant",
    category: "AI Integration",
    tags: ["AI", "INTEGRATION"],
    year: "2025",
    client: "Studio Muse",
    description:
      "A retrieval-augmented AI assistant embedded in a creative studio's workflow — surfacing brand assets, drafting copy, and shipping decks 4× faster than the manual process.",
    challenge:
      "Studio Muse was spending 60% of each project timeline on repetitive tasks: hunting for approved brand assets, drafting boilerplate copy variations, and reformatting slides for each client. Senior creatives were doing junior work.",
    approach:
      "We built a RAG pipeline over the studio's full asset and document library — brand guides, past decks, approved copy — and wrapped it in a simple chat interface embedded in their existing Notion workflow. Creatives could query the assistant for assets, draft copy, or generate slide structures in plain language.",
    outcome: "Deck production time cut from 8 hours to 2. Studio onboarded 2 new client retainers in the quarter using reclaimed bandwidth.",
    outcomeStat: "4× faster delivery",
    coverImage: "https://picsum.photos/seed/muse-studio/1200/800",
    images: [
      "https://picsum.photos/seed/muse-interface/1200/800",
      "https://picsum.photos/seed/muse-output/1200/600",
    ],
  },
  {
    id: "harbor-marketing-site",
    title: "Harbor",
    category: "Website",
    tags: ["WEBSITE", "BRAND"],
    year: "2024",
    client: "Harbor Logistics",
    description:
      "A bold marketing site for a B2B logistics platform. Editorial typography, custom motion, and a CMS the marketing team actually enjoys using.",
    challenge:
      "Harbor's old site looked like every other logistics company — stock photos of trucks, navy gradients, and a contact form buried three clicks deep. Their sales team was sending prospects to a site that actively undermined the pitch they'd just made.",
    approach:
      "We led with editorial design: large typography, high-contrast sections, and a case study structure that let Harbor's numbers do the talking. The CMS was built on Sanity so the marketing team could publish and update without touching a developer. SEO fundamentals — structured data, canonical tags, page speed — were wired in from the start.",
    outcome: "Organic search traffic up 2.1× within 90 days. Sales team reported inbound lead quality significantly improved.",
    outcomeStat: "2.1× organic traffic",
    coverImage: "https://picsum.photos/seed/harbor-logistics/1200/800",
    images: [
      "https://picsum.photos/seed/harbor-interior/1200/800",
      "https://picsum.photos/seed/harbor-mobile/1200/600",
    ],
  },
  {
    id: "clinic-bot",
    title: "Clinic Bot",
    category: "WhatsApp Automation",
    tags: ["WHATSAPP", "HEALTHCARE"],
    year: "2024",
    client: "Apex Clinics",
    description:
      "WhatsApp appointment booking, reminders, and post-visit follow-ups for a multi-location clinic group. Reduced no-shows by 38% in the first quarter.",
    challenge:
      "Apex Clinics had a no-show rate above 30% across four locations. Reminder calls were being made manually by front-desk staff who were already stretched — and patients were simply not picking up. Slots were going unfilled with no system to backfill them.",
    approach:
      "We built a WhatsApp flow that sent automated appointment confirmations, a 24-hour reminder, and a 2-hour reminder — each with a one-tap confirm or reschedule option. Cancellations triggered an instant notification to a waitlist. Post-visit, the system sent a follow-up message with care instructions and a review request.",
    outcome: "No-show rate down 38% in Q1. Front-desk workload reduced by ~3 hours per day across 4 locations.",
    outcomeStat: "−38% no-shows",
    coverImage: "https://picsum.photos/seed/clinic-apex/1200/800",
    images: [
      "https://picsum.photos/seed/clinic-flow/1200/800",
      "https://picsum.photos/seed/clinic-results/1200/600",
    ],
  },
  {
    id: "fleetops",
    title: "FleetOps",
    category: "Full-Stack App",
    tags: ["FULL-STACK", "OPS"],
    year: "2024",
    client: "Rapid Freight",
    description:
      "Internal operations app for a fleet operator — live vehicle tracking, dispatch, driver payouts, and BI dashboards in one cohesive product.",
    challenge:
      "Rapid Freight's dispatch team was coordinating 80+ vehicles across WhatsApp groups, printed sheets, and a basic spreadsheet. Dispatch errors caused missed pickups multiple times per week. Driver payout reconciliation took three days every fortnight and was riddled with disputes.",
    approach:
      "We built a single operations platform with real-time GPS integration, a drag-and-drop dispatch board, and a driver app for job acceptance and POD capture. Payouts were calculated automatically from trip data — drivers could see their earnings in real time. Management got a BI dashboard with daily summaries and exception alerts.",
    outcome: "Dispatch errors down 60%. Payout reconciliation — previously a 3-day manual process — now runs in under an hour.",
    outcomeStat: "−60% dispatch errors",
    coverImage: "https://picsum.photos/seed/fleetops-rapid/1200/800",
    images: [
      "https://picsum.photos/seed/fleetops-map/1200/800",
      "https://picsum.photos/seed/fleetops-dash/1200/600",
    ],
  },
  {
    id: "scout-ai",
    title: "Scout AI",
    category: "AI Integration",
    tags: ["AI", "AUTOMATION"],
    year: "2024",
    client: "Scout Recruiting",
    description:
      "An AI-powered candidate screening pipeline integrated with the client's existing ATS — parsing CVs, scoring fit, and drafting interview prompts on demand.",
    challenge:
      "Scout's recruiters were spending 6 hours manually reviewing 100 CVs before a first-round shortlist could be sent to a client. For high-volume roles this was unsustainable — they were turning down mandates because the team couldn't handle the screening load.",
    approach:
      "We built an AI screening pipeline that connected to their ATS via API. Each incoming CV was parsed, scored against the role criteria, and ranked — with a plain-English summary of fit and suggested interview questions generated automatically. Recruiters reviewed summaries rather than raw CVs, and edge cases were flagged for human attention.",
    outcome: "First-round screening time cut from 6 hours to 45 minutes per 100 applicants. Recruiter capacity up 5×.",
    outcomeStat: "5× recruiter capacity",
    coverImage: "https://picsum.photos/seed/scout-recruit/1200/800",
    images: [
      "https://picsum.photos/seed/scout-pipeline/1200/800",
      "https://picsum.photos/seed/scout-output/1200/600",
    ],
  },
];
