import { useState, useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
import { ArrowUpRight, X } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/seo";

/* ─── Data ───────────────────────────────────────────────────────────────── */
const services = [
  {
    id: "website",
    no: "01",
    pain: "Nobody can find us online.",
    painSub: "Your business exists — but Google doesn't know it.",
    name: "Website Development",
    tagline: "Your storefront, engineered for the internet.",
    description:
      "We design and build fast, beautiful websites that rank on Google, convert visitors into customers, and make your brand impossible to ignore.",
    whyItMatters:
      "Your website is the only digital asset you fully own. Social media algorithms change, but a fast, optimized, custom website is a permanent engine for traffic, credibility, and customer acquisition.",
    stats: [
      { value: "< 2.0s", label: "Average page load speed (LCP) for conversion" },
      { value: "+34%", label: "Typical conversion rate increase post-launch" },
      { value: "100%", label: "Custom design built with SEO foundations" }
    ],
    deliverables: [
      "Custom design — no templates, no compromises",
      "Mobile-first, blazing-fast performance",
      "SEO foundations built in from day one",
      "CMS so you can update content yourself",
      "Analytics and conversion tracking",
    ],
    idealFor: "Businesses, freelancers, restaurants, clinics, startups.",
    accent: "hsl(16, 80%, 52%)",
    heroImage: "https://picsum.photos/seed/svc-web-hero/1400/700",
    detailImages: [
      "https://picsum.photos/seed/svc-web-mobile/700/500",
      "https://picsum.photos/seed/svc-web-cms/700/500",
    ],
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
    whyItMatters:
      "With email open rates dropping below 20%, WhatsApp provides a direct, intimate channel to your customers in India with an average open rate of 80%+. Automating it prevents lead leakage and saves hours of manual follow-up.",
    stats: [
      { value: "98%", label: "Average open rate of automated broadcasts" },
      { value: "< 30s", label: "Response time for common customer FAQs" },
      { value: "-3h", label: "Saved daily per staff member on chat support" }
    ],
    deliverables: [
      "WhatsApp Business API setup & verification",
      "Custom chatbot flows for your use case",
      "Lead capture and CRM integration",
      "Automated order confirmations & reminders",
      "Broadcast campaigns with analytics",
    ],
    idealFor: "Restaurants, e-commerce, clinics, service businesses.",
    accent: "hsl(16, 80%, 52%)",
    heroImage: "https://picsum.photos/seed/svc-wa-hero/1400/700",
    detailImages: [
      "https://picsum.photos/seed/svc-wa-flow/700/500",
      "https://picsum.photos/seed/svc-wa-broadcast/700/500",
    ],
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
    whyItMatters:
      "Off-the-shelf software solves 80% of your problems but forces you to work around the other 20%. Custom full-stack applications are built around your specific operational workflows, giving you absolute control over your data and scale.",
    stats: [
      { value: "10x", label: "Higher capacity compared to no-code databases" },
      { value: "Zero", label: "Per-seat license fees or vendor lock-in" },
      { value: "100%", label: "Ownership of source code and client databases" }
    ],
    deliverables: [
      "Product scoping and technical architecture",
      "UI/UX design tailored to your users",
      "Frontend (React / Next.js) + Backend (Node.js / Python)",
      "Database design, auth, and API integrations",
      "Deployment, monitoring, and handover",
    ],
    idealFor: "Startups, SaaS founders, businesses with custom workflow needs.",
    accent: "hsl(16, 80%, 52%)",
    heroImage: "https://picsum.photos/seed/svc-fs-hero/1400/700",
    detailImages: [
      "https://picsum.photos/seed/svc-fs-dashboard/700/500",
      "https://picsum.photos/seed/svc-fs-code/700/500",
    ],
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
    whyItMatters:
      "AI is no longer just a chatbot on a website. Seamlessly integrating LLMs and RAG pipelines into your internal systems allows your team to analyze massive knowledge bases, draft documents, and automate decisions in seconds.",
    stats: [
      { value: "4x", label: "Increase in operational speed and output" },
      { value: "90%", label: "Automated handling of repetitive tickets" },
      { value: "Secs", label: "To query and search millions of internal docs" }
    ],
    deliverables: [
      "AI strategy consultation for your business",
      "LLM integration (OpenAI, Gemini, custom models)",
      "RAG pipelines for your private knowledge base",
      "AI chatbots for customer support or internal use",
      "Workflow automation with AI decision-making",
    ],
    idealFor: "Any business ready to stop doing manually what a machine can do.",
    accent: "hsl(16, 80%, 52%)",
    heroImage: "https://picsum.photos/seed/svc-ai-hero/1400/700",
    detailImages: [
      "https://picsum.photos/seed/svc-ai-pipeline/700/500",
      "https://picsum.photos/seed/svc-ai-chat/700/500",
    ],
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
    whyItMatters:
      "Over 80% of local searches in Chennai result in a call or a visit within 24 hours. If your local competitor shows up in the Google Maps 3-Pack and you don't, they are capturing your customers directly at the point of intent.",
    stats: [
      { value: "70%", label: "Of all local search clicks go to the top 3 map results" },
      { value: "+52%", label: "Increase in call actions from optimized profiles" },
      { value: "84%", label: "Of views come from discovery (non-branded) searches" }
    ],
    deliverables: [
      "GMB profile setup and verification",
      "Category, keyword & service optimisation",
      "Weekly Google Posts to stay active",
      "Review strategy and response management",
      "Monthly reporting on search visibility & calls",
    ],
    idealFor: "Local shops, clinics, salons, restaurants, service providers.",
    accent: "hsl(16, 80%, 52%)",
    heroImage: "/asset/gmb optimation page/GMB Optimization.png",
    detailImages: [
      "/asset/gmb optimation page/GMB Optimization 2.png",
      "/asset/gmb optimation page/GMB Optimization 3.png",
    ],
  },
  {
    id: "digital-id",
    no: "06",
    pain: "Our IDs are paper cards nobody actually carries.",
    painSub: "Printing is slow, revoking is impossible, and lost cards stay lost.",
    name: "Digital ID Cards",
    tagline: "Identity that lives in your pocket, not your printer.",
    description:
      "We design and build smart digital ID card systems — QR-enabled, verifiable, and delivered instantly via WhatsApp or email. Works for employees, students, events, and membership programmes.",
    whyItMatters:
      "Traditional plastic or paper cards are expensive to print, easy to lose, and impossible to revoke remotely. A digital ID card system delivers secure, verified credentials instantly via WhatsApp or email with a single scan.",
    stats: [
      { value: "100%", label: "Instantly revokable and updateable via dashboard" },
      { value: "Zero", label: "Printing, laminating, or shipping costs" },
      { value: "1 Tap", label: "To deliver directly to a user's WhatsApp wallet" }
    ],
    deliverables: [
      "Custom-branded digital ID card design",
      "QR code with real-time verification portal",
      "Bulk generation and instant WhatsApp / email delivery",
      "Admin dashboard — issue, revoke, and update cards",
      "Expiry management and renewal reminders",
    ],
    idealFor: "Schools, corporates, event organisers, clinics, membership clubs.",
    accent: "hsl(16, 80%, 52%)",
    heroImage: "https://picsum.photos/seed/svc-id-hero/1400/700",
    detailImages: [
      "https://picsum.photos/seed/svc-id-card/700/500",
      "https://picsum.photos/seed/svc-id-qr/700/500",
    ],
  },
];

const pricingTiers = [
  {
    id: "starter",
    name: "Get Found",
    price: "₹35,000",
    tagline: "Your business shows up where customers are already looking — Google Maps, WhatsApp, and a clean web presence.",
    highlight: false,
    includes: [
      "Google My Business setup, category optimisation & verification",
      "3 months of weekly Google Posts and review response management",
      "WhatsApp Business number setup with automated greeting + away messages",
      "1-page landing site (services, contact, location, Google Map embed)",
      "Basic SEO — title tags, meta descriptions, sitemap",
    ],
    bestFor: "Shops, salons, clinics, tuition centres, food businesses, solo practitioners.",
  },
  {
    id: "business",
    name: "Get Selling",
    price: "₹90,000",
    tagline: "A proper website that converts visitors into enquiries, paired with WhatsApp automation that handles them for you.",
    highlight: true,
    includes: [
      "Custom-designed 6–8 page website (CMS so you update it yourself)",
      "Mobile-first, fast-loading — Core Web Vitals optimised",
      "WhatsApp chatbot: lead capture, FAQ flows, and enquiry routing",
      "Automated broadcast campaigns with analytics",
      "Google My Business optimisation included",
      "30-day post-launch support window",
    ],
    bestFor: "Established businesses, agencies, real estate, clinics, service providers ready to convert online.",
  },
  {
    id: "scale",
    name: "Get Built",
    price: "₹2,00,000",
    tagline: "A full-stack product or platform — with AI, automation, and admin tools — built for businesses that have outgrown off-the-shelf software.",
    highlight: false,
    includes: [
      "Custom web application (SaaS, booking system, portal, internal tool)",
      "Database design, authentication, REST/GraphQL APIs",
      "AI integration: LLM chatbot, RAG pipeline, or workflow automation",
      "WhatsApp API + CRM integration for lead management",
      "Admin dashboard with analytics and role-based access",
      "Deployment, monitoring, documentation, and handover",
    ],
    bestFor: "Startups, SaaS founders, enterprises with complex workflows or data that off-the-shelf can't handle.",
  },
];

const steps = [
  { n: "01", title: "Discover", desc: "We map your goals, constraints, and users in a focused kick-off call." },
  { n: "02", title: "Design",   desc: "Wireframes and visual design reviewed with you before a single line of code." },
  { n: "03", title: "Build",    desc: "Weekly demos. No black-box sprints. You see progress every step of the way." },
  { n: "04", title: "Launch",   desc: "We ship, monitor, and hand over with full documentation and training." },
];

/* ─── Component ──────────────────────────────────────────────────────────── */
const Services = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const typeParam = searchParams.get("type");
  const [active, setActive] = useState<string | null>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (typeParam && services.some(s => s.id === typeParam)) {
      setActive(typeParam);
    } else {
      setActive(null);
    }
  }, [typeParam]);

  const handleSetActive = (id: string | null, trigger?: HTMLButtonElement) => {
    if (id) {
      if (trigger) triggerRef.current = trigger;
      setSearchParams({ type: id });
    } else {
      setSearchParams({});
      // Return focus to the button that opened the overlay
      if (triggerRef.current) {
        triggerRef.current.focus();
        triggerRef.current = null;
      }
    }
  };

  const activeService = services.find(s => s.id === active) ?? null;

  // Lock body scroll when overlay is open
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") handleSetActive(null); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Focus trap inside overlay
  useEffect(() => {
    if (!active || !overlayRef.current) return;

    const focusableSelectors = 'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const container = overlayRef.current;
    const focusable = Array.from(container.querySelectorAll<HTMLElement>(focusableSelectors));
    if (focusable.length) focusable[0].focus();

    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };

    document.addEventListener("keydown", trap);
    return () => document.removeEventListener("keydown", trap);
  }, [active]);

  return (
    <Layout>
      <Helmet>
        <title>Services — Website Development, WhatsApp Automation, Digital ID Cards & More | SYNHA Technologies</title>
        <meta name="description" content="Websites, WhatsApp automation, full-stack apps, AI integration, Google My Business, and Digital ID Cards — SYNHA Technologies, Chennai." />
        <meta name="keywords" content="website development services, WhatsApp Business API, full-stack application development, AI integration services, Google My Business optimization, digital ID card system, digital agency services Chennai" />
        <link rel="canonical" href="https://synha.tech/services" />
        <script type="application/ld+json">
          {JSON.stringify(generateBreadcrumbSchema([
            { name: "Home", url: "https://synha.tech/" },
            { name: "Services", url: "https://synha.tech/services" },
          ]))}
        </script>
      </Helmet>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="container-wide pt-12 md:pt-20 pb-16 md:pb-24">
        <div className="max-w-3xl">
          <h1
            className="font-display font-bold text-foreground leading-[0.92] tracking-[-0.04em] mb-8"
            style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}
          >
            Six ways{" "}<br />
            we ship<span className="text-accent">.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
            Every service we offer starts with a real business problem.
            Pick the one that sounds most like yours.
          </p>
        </div>
      </section>

      {/* ── Pain-point cards ─────────────────────────────────────────────── */}
      <section className="border-t border-separator">
        {services.map((svc) => (
          <button
            key={svc.id}
            onClick={(e) => handleSetActive(svc.id, e.currentTarget)}
            className="w-full text-left group border-b border-separator transition-all duration-300 hover:bg-secondary/60 focus:outline-none focus-visible:bg-secondary/60"
          >
            <div className="container-wide py-8 md:py-10">
              <div className="grid grid-cols-[auto_1fr_auto] gap-6 md:gap-10 items-center">
                <span className="font-mono text-sm text-muted-foreground w-8 shrink-0">
                  {svc.no}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xl md:text-2xl lg:text-3xl font-semibold text-foreground mb-1 group-hover:text-accent transition-colors duration-300">
                    {svc.pain}
                  </p>
                  <p className="text-sm text-muted-foreground hidden md:block">{svc.painSub}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs uppercase tracking-widest text-muted-foreground hidden lg:block">
                    {svc.name}
                  </span>
                  <span className="w-10 h-10 border border-separator rounded-full flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300" aria-hidden="true">
                    <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-white transition-colors duration-300" />
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </section>

      {/* ── How we work ──────────────────────────────────────────────────── */}
      <section className="container-wide py-24 md:py-32">
        <h2 className="text-headline mb-16">How we work</h2>
        <div className="border-t border-separator">
          {steps.map((step, i) => (
            <div key={step.n} className="grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr] gap-8 md:gap-16 border-b border-separator py-10 md:py-12 items-start">
              <p
                className="font-display font-bold text-foreground/10 leading-none tracking-[-0.04em]"
                style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
                aria-hidden="true"
              >
                {step.n}
              </p>
              <div>
                <h3 className="font-display text-xl md:text-2xl font-semibold mb-3 tracking-[-0.02em]">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed max-w-lg">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pricing ──────────────────────────────────────────────────────── */}
      <section className="container-wide pb-24 md:pb-32">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <h2 className="text-headline">What you pay for</h2>
          <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
            Fixed price. Defined scope. No retainers or surprise invoices.
          </p>
        </div>

        <div className="border-t border-separator">
          {pricingTiers.map((tier, i) => (
            <div
              key={tier.id}
              className={`border-b border-separator py-10 md:py-12 grid grid-cols-1 md:grid-cols-[260px_1fr_200px] gap-8 md:gap-12 items-start ${
                tier.highlight ? "bg-secondary/40 -mx-4 px-4 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8" : ""
              }`}
            >
              {/* Left: tier label + price */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-muted-foreground/40 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display font-bold text-foreground text-xl tracking-[-0.02em]">
                    {tier.name}
                  </span>
                  {tier.highlight && (
                    <span className="font-mono text-[10px] uppercase tracking-widest border border-accent text-accent px-2 py-0.5">
                      Popular
                    </span>
                  )}
                </div>
                <p className="font-mono text-xs text-muted-foreground/60 mb-1">Starting from</p>
                <p
                  className="font-display font-bold text-foreground tracking-[-0.03em] leading-none"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}
                >
                  {tier.price}
                </p>
              </div>

              {/* Middle: tagline + bundle */}
              <div>
                <p className="text-foreground font-medium mb-5 leading-snug text-base md:text-lg">
                  {tier.tagline}
                </p>
                <div className="space-y-2 mb-6">
                  {tier.includes.map((item, ii) => (
                    <div key={ii} className="flex items-start gap-3">
                      <span className="text-accent text-xs mt-1 shrink-0">▸</span>
                      <span className="text-sm text-muted-foreground leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
                <p className="font-mono text-xs text-muted-foreground/50">
                  <span className="text-muted-foreground/80">Best for:</span> {tier.bestFor}
                </p>
              </div>

              {/* Right: CTA */}
              <div className="flex md:justify-end md:items-start">
                <Link
                  to={`/contact?budget=${tier.id}`}
                  className="group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest border border-foreground px-5 py-3 hover:bg-foreground hover:text-background transition-colors duration-200"
                >
                  Get a quote
                  <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-muted-foreground/50 leading-relaxed max-w-2xl">
          All prices are starting-from estimates. Complex or multi-integration projects get a custom quote.
          Every engagement begins with a fixed deliverables list so you know exactly what you're paying for before work starts.
          Standalone services (e.g. GMB-only or WhatsApp-only) are available outside these bundles — just ask.
        </p>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="bg-foreground text-background">
        <div className="container-wide py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
            <h2
              className="font-display font-bold text-background leading-[0.9] tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
            >
              Let's fix it<span style={{ color: "hsl(16 80% 62%)" }}>.</span>
            </h2>
            <div className="shrink-0">
              <Link
                to="/contact"
                className="group btn-spring inline-flex items-center justify-between gap-4 text-sm uppercase tracking-widest font-mono bg-background text-foreground pl-7 pr-2 py-2 hover:bg-accent hover:text-white"
              >
                <span>Start a project</span>
                <span className="w-8 h-8 rounded-full bg-foreground/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Full-screen service detail overlay ───────────────────────────── */}
      {activeService && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-overlay-title"
          className="fixed inset-0 z-[1000] flex flex-col overflow-y-auto animate-fade-in"
          style={{ backgroundColor: "hsl(var(--background))" }}
        >
          {/* Top bar */}
          <div className="sticky top-0 z-10 border-b border-separator bg-background/95 backdrop-blur-sm">
            <div className="container-wide flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <span className="font-mono text-xs text-muted-foreground">{activeService.no}</span>
                <span className="w-px h-4 bg-separator" aria-hidden="true" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{activeService.name}</span>
              </div>
              <button
                onClick={() => handleSetActive(null)}
                className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors group"
                aria-label="Close service detail"
              >
                <span className="hidden sm:inline">Close</span>
                <span className="w-8 h-8 border border-separator rounded-full flex items-center justify-center group-hover:border-foreground transition-colors" aria-hidden="true">
                  <X size={14} />
                </span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">

            {/* Problem → Solution header */}
            <div className="container-wide pt-16 md:pt-20 pb-16 md:pb-20">
              <div className="max-w-5xl mx-auto">
                <p className="text-label mb-6 accent-dot">The problem</p>
                <blockquote
                  className="font-display font-bold text-muted-foreground leading-[1.05] tracking-[-0.03em] mb-4"
                  style={{ fontSize: "clamp(1.6rem, 3.5vw, 3rem)" }}
                >
                  "{activeService.pain}"
                </blockquote>
                <p className="text-muted-foreground text-base md:text-lg mb-14 max-w-xl">{activeService.painSub}</p>

                <p className="text-xs uppercase tracking-widest font-mono text-muted-foreground/50 mb-5">Our answer</p>
                <h3
                  id="service-overlay-title"
                  className="font-display font-bold text-foreground leading-[0.95] tracking-[-0.04em] mb-6"
                  style={{ fontSize: "clamp(2.8rem, 7vw, 6.5rem)" }}
                >
                  {activeService.tagline}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12 pt-12 border-t border-separator">
                  <div>
                    <p className="text-xs uppercase tracking-widest font-mono text-muted-foreground/50 mb-4">Our approach</p>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {activeService.description}
                    </p>
                  </div>
                  {activeService.whyItMatters && (
                    <div>
                      <p className="text-xs uppercase tracking-widest font-mono text-muted-foreground/50 mb-4">The stakes</p>
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        {activeService.whyItMatters}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Service images */}
            <div className="container-wide pb-0">
              <div className="max-w-5xl mx-auto space-y-3">
                <div className="overflow-hidden">
                  <img
                    src={activeService.heroImage}
                    alt={`${activeService.name} — hero visual`}
                    width={1400}
                    height={700}
                    loading="lazy"
                    className="w-full object-cover"
                    style={{ aspectRatio: "2/1" }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {activeService.detailImages.map((src, i) => (
                    <div key={i} className="overflow-hidden">
                      <img
                        src={src}
                        alt={`${activeService.name} — detail ${i + 1}`}
                        width={700}
                        height={500}
                        loading="lazy"
                        className="w-full object-cover"
                        style={{ aspectRatio: "7/5" }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats / Impact section */}
            {activeService.stats && (
              <div className="container-wide py-16 md:py-20 border-t border-separator mt-16 md:mt-20">
                <div className="max-w-5xl mx-auto">
                  <p className="text-xs uppercase tracking-widest font-mono text-muted-foreground/50 mb-10">Measurable Impact</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
                    {activeService.stats.map((stat, i) => (
                      <div key={i} className="border-l-2 border-accent pl-6">
                        <p className="font-display font-bold text-foreground leading-none tracking-tight mb-3" style={{ fontSize: "clamp(2.3rem, 4vw, 3.8rem)" }}>
                          {stat.value}
                        </p>
                        <p className="text-sm text-muted-foreground leading-snug">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Deliverables — full-width dark section */}
            <div className="bg-foreground text-background mt-16 md:mt-20">
              <div className="container-wide py-16 md:py-20">
                <div className="max-w-5xl mx-auto">
                  <p className="text-xs uppercase tracking-widest font-mono text-background/40 mb-10">
                    What you get
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-0 border-t border-background/10">
                    {activeService.deliverables.map((d, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-4 py-7 border-b border-background/10 ${
                          i % 3 !== 2 ? "md:border-r md:border-background/10 md:pr-8" : ""
                        } ${i % 3 !== 0 ? "md:pl-8" : ""} ${
                          i % 2 === 0 ? "sm:border-r sm:border-background/10 sm:pr-6 md:border-r-0 md:pr-0" : "sm:pl-6 md:pl-0"
                        }`}
                      >
                        <span className="font-mono text-xs text-background/30 shrink-0 tabular-nums pt-0.5">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className="font-display font-semibold text-background leading-snug"
                          style={{ fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)", letterSpacing: "-0.01em" }}
                        >
                          {d}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Ideal for + CTA + Other services */}
            <div className="container-wide py-16 md:py-20">
              <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">

                  {/* Ideal for */}
                  <div>
                    <p className="text-label mb-4 accent-dot">Ideal for</p>
                    <p className="text-base text-muted-foreground leading-relaxed mb-10">{activeService.idealFor}</p>

                    {/* Other services */}
                    <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Other services</p>
                    <div className="flex flex-wrap gap-2">
                      {services
                        .filter(s => s.id !== activeService.id)
                        .map(s => (
                          <button
                            key={s.id}
                            onClick={(e) => handleSetActive(s.id, e.currentTarget)}
                            className="px-3 py-1.5 text-xs border border-separator text-muted-foreground hover:border-foreground hover:text-foreground transition-colors"
                          >
                            {s.name}
                          </button>
                        ))}
                    </div>
                  </div>

                  {/* CTA — inverted */}
                  <div className="bg-foreground text-background p-8 md:p-10 flex flex-col justify-between gap-8">
                    <div>
                      <p
                        className="font-display font-bold text-background leading-[0.95] tracking-[-0.03em] mb-4"
                        style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}
                      >
                        Sounds like you?
                      </p>
                      <p className="text-background/60 text-sm leading-relaxed">
                        Tell us about your project and we'll put together a clear plan: deliverables, timeline, and a fixed price.
                      </p>
                    </div>
                    <Link
                      to="/contact"
                      onClick={() => handleSetActive(null)}
                      className="group btn-spring inline-flex items-center justify-between gap-4 text-xs font-mono uppercase tracking-widest bg-background text-foreground pl-6 pr-2 py-2 hover:bg-accent hover:text-white self-start"
                    >
                      <span>Start this project</span>
                      <span className="w-8 h-8 rounded-full bg-foreground/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </Layout>
  );
};

export default Services;
