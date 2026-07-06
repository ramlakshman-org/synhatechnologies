import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
import { generateBreadcrumbSchema } from "@/utils/seo";

const clients = [
  { name: "Atlas & Co.",       sector: "Homeware & Retail" },
  { name: "Northstar Realty",  sector: "Real Estate" },
  { name: "Ledger Finance",    sector: "Fintech" },
  { name: "Harbor Logistics",  sector: "B2B Logistics" },
  { name: "Apex Clinics",      sector: "Healthcare" },
  { name: "Studio Muse",       sector: "Creative Agency" },
  { name: "Rapid Freight",     sector: "Fleet & Ops" },
  { name: "Scout Recruiting",  sector: "HR Tech" },
];

const capabilities = [
  { no: "01", name: "Web Design & Development" },
  { no: "02", name: "WhatsApp Business API" },
  { no: "03", name: "Conversational Automation" },
  { no: "04", name: "Full-Stack Engineering" },
  { no: "05", name: "SaaS Platforms" },
  { no: "06", name: "AI & LLM Integration" },
  { no: "07", name: "RAG Pipelines" },
  { no: "08", name: "Google My Business" },
  { no: "09", name: "Digital ID Cards" },
  { no: "10", name: "Technical Strategy" },
  { no: "11", name: "CMS & Content Systems" },
];

const About = () => {
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.95) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Layout>
      <Helmet>
        <title>About Us — Independent Digital Agency, Chennai, Tamil Nadu | SYNHA Technologies</title>
        <meta name="description" content="SYNHA Technologies is an independent digital agency based in Chennai, Tamil Nadu. Small team, senior hands on every project, no middle layer. Serving clients across India." />
        <meta name="keywords" content="about SYNHA Technologies, Chennai digital agency, independent web agency, small development team, senior developers Chennai" />
        <link rel="canonical" href="https://synha.tech/about" />
        <script type="application/ld+json">
          {JSON.stringify(generateBreadcrumbSchema([
            { name: "Home", url: "https://synha.tech/" },
            { name: "About", url: "https://synha.tech/about" },
          ]))}
        </script>
      </Helmet>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="container-wide pt-20 md:pt-32 pb-20 md:pb-32">
        <h1
          className="font-display font-bold text-foreground leading-[0.9] tracking-[-0.04em] mb-16 md:mb-20 animate-fade-in-up"
          style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}
        >
          <span className="sr-only">About: </span>
          A small{" "}<br />
          studio<span className="text-accent">.</span><br />
          Built for{" "}<br />
          shipping<span className="text-accent">.</span>
        </h1>

        {/* Two-column intro */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 border-t border-separator pt-12 reveal">
          <p className="text-lg md:text-xl leading-relaxed text-muted-foreground">
            <span className="text-foreground font-medium">SYNHA Technologies</span> is an independent
            digital agency based in Chennai, Tamil Nadu. We build the website,
            app, or automation that becomes the front door of your business —
            and we ship it in weeks, not months.
          </p>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
            <p>
              We work across six disciplines — websites, WhatsApp automations,
              full-stack applications, AI integrations, Google My Business
              optimization, and digital ID cards — usually in combination.
            </p>
            <p>
              The throughline is craft, speed, and a stubborn preference for
              shipping over slideware. Small team. Senior hands on every project.
              No middle layer.
            </p>
          </div>
        </div>
      </section>

      {/* ── FOUNDER — E-E-A-T: named person behind the work ─────────────── */}
      <section className="container-wide pb-20 md:pb-28 border-b border-separator reveal">
        <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-10 md:gap-20 items-start">
          {/* Avatar */}
          <div className="flex flex-col items-start gap-4">
            <div className="w-20 h-20 rounded-full bg-foreground flex items-center justify-center">
              <span className="font-display font-bold text-background text-2xl select-none">RR</span>
            </div>
          </div>
          {/* Bio */}
          <div>
            <p className="font-display font-bold text-foreground text-2xl md:text-3xl tracking-[-0.02em] mb-1">
              Ram Rishikesh
            </p>
            <p className="font-mono text-xs text-muted-foreground/60 uppercase tracking-widest mb-6">
              Founder · Chennai, Tamil Nadu
            </p>
            <div className="space-y-4 text-muted-foreground leading-relaxed max-w-xl">
              <p>
                Started SYNHA after noticing that most Chennai businesses were choosing
                between expensive agencies with account managers or cheap freelancers
                with no accountability. There was no good middle option.
              </p>
              <p>
                Every project that comes through SYNHA is handled by senior hands from
                brief to deployment — no juniors, no outsourcing, no account manager as
                the only person you can actually talk to.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES — numbered list ──────────────────────────────────── */}
      <section className="bg-foreground text-background">
        <div className="container-wide py-20 md:py-28">
          <p className="text-xs uppercase tracking-widest text-background/40 font-mono mb-12 reveal">
            What we do
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-background/10">
            {capabilities.map((cap, i) => (
              <div
                key={cap.no}
                className={`reveal reveal-delay-${Math.min((i % 4) + 1, 4)} flex items-baseline gap-6 py-6 border-b border-background/10 ${
                  i % 2 === 0 ? "sm:border-r sm:border-background/10 sm:pr-10" : "sm:pl-10"
                }`}
              >
                <span className="font-mono text-xs text-background/30 shrink-0 tabular-nums">
                  {cap.no}
                </span>
                <span
                  className="font-display font-semibold text-background"
                  style={{ fontSize: "clamp(1.1rem, 2vw, 1.5rem)", letterSpacing: "-0.02em" }}
                >
                  {cap.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENTS ──────────────────────────────────────────────────────── */}
      <section className="container-wide py-20 md:py-28">
        <div className="flex items-baseline justify-between mb-12 reveal">
          <h2 className="text-headline">Selected clients</h2>
          <p className="text-label hidden md:block">2023–2026</p>
        </div>

        <div className="border-t border-separator">
          {clients.map((client, i) => (
            <div
              key={client.name}
              className={`reveal reveal-delay-${Math.min((i % 4) + 1, 4)} flex items-baseline justify-between gap-6 py-5 border-b border-separator group`}
            >
              <span
                className="font-display font-semibold text-foreground group-hover:text-accent transition-colors duration-300"
                style={{ fontSize: "clamp(1.25rem, 2.5vw, 2rem)", letterSpacing: "-0.02em" }}
              >
                {client.name}
              </span>
              <span className="text-label shrink-0">{client.sector}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PHILOSOPHY — contrasting section ─────────────────────────────── */}
      <section className="border-t border-separator bg-secondary/40">
        <div className="container-wide py-20 md:py-28">
          <div className="max-w-3xl reveal">
            <p className="font-mono text-xs text-muted-foreground mb-8 tracking-widest">How we think</p>
            <blockquote
              className="font-display font-bold text-foreground leading-[1.1] tracking-[-0.03em]"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
            >
              "We'd rather ship something real in three weeks than spend three
              months perfecting a deck that never ships."
            </blockquote>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="bg-foreground text-background">
        <div className="container-wide py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
            <h2
              className="font-display font-bold text-background leading-[0.9] tracking-[-0.04em] reveal"
              style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
            >
              Let's work{" "}<br />
              together<span style={{ color: "hsl(16 80% 62%)" }}>.</span>
            </h2>
            <div className="reveal reveal-delay-2 shrink-0">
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

    </Layout>
  );
};

export default About;
