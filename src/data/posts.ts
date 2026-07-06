export interface PostVisual {
  label: string;   // large text shown in the visual panel
  bg: string;      // CSS background color
  color: string;   // text color
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  readTime: number;       // minutes
  publishedAt: string;    // ISO date string
  updatedAt?: string;     // ISO date string — shown as "Updated" badge
  featured?: boolean;     // pin to top of blog listing
  visual?: PostVisual;    // Stripe-style colored panel for blog card
  coverImage?: string;
  // E-E-A-T: named author signals expertise and experience
  author?: { name: string; role: string };
  body: string;           // markdown
}

export const posts: Post[] = [
  {
    slug: "how-much-does-a-website-cost-in-chennai-2026",
    title: "How Much Does a Website Cost in Chennai? (2026 Guide)",
    excerpt:
      "Fixed-price breakdown for every type of business website — from a 5-page brochure site to a full-stack application — with no hidden fees and no freelancer lottery.",
    category: "Pricing",
    tags: ["website", "pricing", "chennai", "budgeting"],
    readTime: 7,
    publishedAt: "2026-07-01",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900&auto=format&fit=crop&q=80",
    visual: { label: "₹₹₹", bg: "hsl(38 60% 12%)", color: "hsl(38 80% 62%)" },
    author: { name: "Ram Rishikesh", role: "Founder, SYNHA Technologies" },
    body: `
Chennai's web development market spans from ₹5,000 freelancers on Fiverr to ₹15 lakh agency retainers. Neither number tells you what a *good* website actually costs, or what you're giving up at each price point.

Here's the honest breakdown — based on what we actually charge, and why.

## The four tiers

### Tier 1 — Template builds (₹15,000–₹30,000)
A freelancer uses Wix, Squarespace, or a pre-built WordPress theme. Good for: a restaurant needing a menu page, a local tutor needing an online presence. Not good for: anyone who needs to rank in Google, load fast on 4G, or stand out from competitors.

### Tier 2 — Custom design, standard CMS (₹50,000–₹1,20,000)
This is where SYNHA starts. A proper brief, custom design system, built on a fast framework (Next.js or Astro), deployed on a global CDN. This is what most Chennai businesses in the ₹1 Cr+ revenue range need.

### Tier 3 — Full-stack application (₹1,50,000–₹5,00,000)
Custom database, user authentication, admin panels, integrations with payment gateways or WhatsApp API. For SaaS products, platforms, or businesses with complex internal workflows.

### Tier 4 — Enterprise / ongoing (₹5,00,000+)
Multi-region, compliance requirements, dedicated support SLA, phased delivery. Not our typical engagement — but we do it for the right client.

## What drives the number?

The honest answer: **design complexity + integration count + content volume**.

A 5-page brochure site with one contact form is straightforward. Add an e-commerce layer, a booking system, a WhatsApp chatbot, and bilingual content and you're looking at 3–4× the work.

## What we charge

All SYNHA projects are fixed-price. No hourly billing, no scope creep invoices.

| Service | Starting from |
|---------|--------------|
| Website (brochure / portfolio) | ₹50,000 |
| E-commerce storefront | ₹90,000 |
| Full-stack web application | ₹1,50,000 |
| WhatsApp automation | ₹40,000 |
| AI integration | ₹75,000 |
| Google My Business setup | ₹15,000 |

Every project includes domain setup, hosting configuration, basic SEO, and a 30-day support window.

## What cheap websites actually cost you

A ₹10,000 website that loads in 8 seconds loses you roughly 50% of mobile visitors before they see your product. If your average customer is worth ₹5,000 in revenue, a site that converts at 1% instead of 3% costs you ₹10,000 per 100 visitors. The math compounds fast.

## How to get a quote

Tell us your business, what the site needs to do, and roughly when you need it. We reply within one business day with a fixed price and a timeline — not a "let's schedule a discovery call" runaround.
    `.trim(),
  },
  {
    slug: "whatsapp-automation-for-restaurants-chennai",
    title: "How Chennai Restaurants Are Using WhatsApp to Handle 300+ Orders a Day",
    excerpt: "A look at how three local restaurants automated their order confirmations, reservation reminders, and menu broadcasts — cutting response time from 20 minutes to under 60 seconds.",
    category: "WhatsApp",
    tags: ["whatsapp", "automation", "restaurants", "chennai"],
    readTime: 5,
    publishedAt: "2026-06-18",
    coverImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=900&auto=format&fit=crop&q=80",
    visual: { label: "WA", bg: "hsl(142 50% 10%)", color: "hsl(142 70% 52%)" },
    author: { name: "Ram Rishikesh", role: "Founder, SYNHA Technologies" },
    body: `
Chennai's restaurant industry runs on speed. A table that isn't confirmed is a table that's lost. A delivery order that isn't acknowledged becomes a cancellation.

Here's how three Chennai restaurants we've worked with automated their WhatsApp operations.

## The problem: too many messages, too few hands

Before automation, a typical Chennai restaurant receives 50–150 WhatsApp messages daily — order enquiries, reservation requests, menu questions, delivery status pings. With one or two staff handling this manually, response times average 15–25 minutes during peak hours.

## What the automation actually does

### Order confirmation flow
When a customer sends an order, the bot acknowledges instantly, asks for their delivery address, confirms the estimated time, and sends a structured order summary — all within 30 seconds.

### Reservation reminders
24 hours before a booking, an automated reminder goes out. 2 hours before, another with parking details and a confirmation button. No-show rates dropped 40% for one of our clients.

### Broadcast campaigns
Weekly specials, new menu items, and seasonal offers are broadcast to opted-in customers. Average open rate: 70–85%. Compare that to email's 20%.

## The numbers

| Metric | Before | After |
|--------|--------|-------|
| Avg. response time | 18 min | 45 sec |
| Orders handled per day | 80 | 300+ |
| Staff hours on WhatsApp | 4 hrs | 30 min |
| Customer complaints | High | Minimal |

## What it costs to set up

A full WhatsApp automation system for a restaurant — API setup, chatbot flows, broadcast templates, and integration with your existing ordering process — starts at ₹40,000. Most setups pay for themselves within the first month.
    `.trim(),
  },
  {
    slug: "gmb-optimisation-local-business-chennai",
    title: "Why Your Chennai Competitor Ranks Above You on Google Maps (And How to Fix It)",
    excerpt: "Google My Business ranking isn't random. These are the five signals that actually move the needle for local Chennai businesses — most of which take less than a week to fix.",
    category: "Strategy",
    tags: ["gmb", "local-seo", "google-maps", "chennai"],
    readTime: 6,
    publishedAt: "2026-06-05",
    coverImage: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=900&auto=format&fit=crop&q=80",
    visual: { label: "GMB", bg: "hsl(217 50% 10%)", color: "hsl(217 80% 65%)" },
    author: { name: "Ram Rishikesh", role: "Founder, SYNHA Technologies" },
    body: `
If you search "dentist near me" in Chennai, three businesses appear at the top of Google Maps before any website results. Those three get 70% of the clicks. Everyone below the fold is effectively invisible.

Here's why they rank there — and how to join them.

## Signal 01 — Proximity (you can't change this)

Google prioritises businesses physically close to the searcher. If your clinic is in T. Nagar and someone searches from Adyar, you'll lose to a closer competitor regardless of how good your profile is. The fix: make sure your address, service area, and pin are accurate.

## Signal 02 — Relevance (most businesses get this wrong)

Your business category, services, and description need to match what people actually search for. "Dental Clinic" is too generic. "Orthodontist in T. Nagar" is what your customers type. Most GMB profiles use the default category and nothing else.

## Signal 03 — Reviews (quantity + recency + response rate)

Google's local algorithm weighs three review factors: total count, recency (reviews older than 90 days decay), and response rate. A business with 50 reviews all from 2023 ranks lower than one with 30 reviews spread across the last 6 months.

The fix: set up a simple WhatsApp automation that asks satisfied customers to leave a review 48 hours after their visit.

## Signal 04 — Google Posts (almost nobody does this)

Google Posts are short updates — offers, events, new services — that appear on your profile. Posting weekly signals to Google that your business is active. Most competitors in Chennai haven't posted in months. This is a fast win.

## Signal 05 — Photos (more than you think)

Profiles with 100+ photos get 520% more calls than those with under 10. Add interior, exterior, team, and service photos. Label them properly. Update monthly.

## How long does it take?

With consistent effort, most Chennai businesses see meaningful ranking improvement within 4–6 weeks of fixing all five signals. We manage this for clients on a retainer — ₹15,000/month covers everything.
    `.trim(),
  },
  {
    slug: "full-stack-app-vs-no-code-tools",
    title: "No-Code vs Custom Build: The Honest Comparison for Tamil Nadu Businesses",
    excerpt: "Bubble, Glide, and Webflow can get you 80% of the way there fast. Here's exactly when the remaining 20% justifies building from scratch — and when it doesn't.",
    category: "Technical",
    tags: ["fullstack", "no-code", "build-vs-buy", "saas"],
    readTime: 8,
    publishedAt: "2026-05-20",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&auto=format&fit=crop&q=80",
    visual: { label: "{ }", bg: "hsl(260 40% 10%)", color: "hsl(260 80% 72%)" },
    author: { name: "Ram Rishikesh", role: "Founder, SYNHA Technologies" },
    body: `
No-code tools have gotten genuinely good. Bubble can build a marketplace. Glide can build a field-ops app. Webflow can build a site that looks like it cost ₹5 lakhs to build.

But there are specific moments where custom code is the only answer. Here's the honest breakdown.

## When no-code wins

**Speed and budget are the primary constraint.** If you need something working in 2 weeks on a ₹20,000 budget, no-code wins. A Glide app for internal stock tracking or a Webflow site for a new service line is the right call.

**The workflow is standard.** CRM, booking calendar, basic e-commerce, form-to-email flows — all of this is solved by no-code tools and you'd be paying a developer to rebuild what Airtable already does.

**You're validating an idea.** Before spending ₹2 lakhs on a custom SaaS, build the MVP on Bubble, get 10 paying customers, then invest in the real product.

## When custom code wins

**You need integrations no-code can't handle.** WhatsApp Business API, Indian payment gateways with split settlements, government APIs, custom ERP systems — these don't have Zapier connectors. You need code.

**Performance is critical.** No-code platforms run on shared infrastructure. A custom React + Node.js app deployed on a VPS can handle 10× the load at a fraction of the latency. For anything with real traffic, this matters.

**You're building a product, not a tool.** If the software IS the business — a SaaS you're selling to customers — no-code's per-seat pricing and vendor lock-in will kill your margins at scale.

**You need full data control.** DPDP Act compliance, patient data, financial records, custom audit logs — you need to own your database, not rent it inside a no-code platform's backend.

## The hybrid answer

We often recommend: no-code for the frontend and admin UI, custom code for the critical backend logic and integrations. This cuts build time by 40% while keeping the parts that matter under your control.
    `.trim(),
  },
];
