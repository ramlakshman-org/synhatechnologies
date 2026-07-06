import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
import { FAQSection } from "@/components/FAQ";
import { HeroServiceIcons } from "@/components/HeroServiceIcons";
import { CursorTrail } from "@/components/CursorTrail";
import { projects } from "@/data/projects";
import { posts } from "@/data/posts";
import { generateFAQSchema, generateOrganizationSchema, generateLocalBusinessSchema, generateWebSiteSchema, graphSchema } from "@/utils/seo";
import { faqs } from "@/data/faq";
import { useMouseParallax, parallaxLayerStyle } from "@/hooks/use-mouse-parallax";

const homeServices = [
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
    desc: "GMB onboarding, profile setup, and ongoing optimization — regular posts, reviews, and listings management.",
  },
  {
    id: "digital-id",
    no: "06",
    title: "Digital ID Cards",
    desc: "QR-enabled digital ID cards for staff, students, and members — branded, verifiable, and delivered via WhatsApp or email.",
  },
];

const metrics = [
  { value: "47+", label: "Projects shipped" },
  { value: "3",   label: "Years running" },
  { value: "6",   label: "Core services" },
  { value: "2–4w", label: "Avg. delivery" },
];

const Index = () => {
  const featured = projects.slice(0, 4);
  const { containerRef: heroRef, pointer } = useMouseParallax<HTMLElement>();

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
        <title>Website Development & WhatsApp Automation Agency — Chennai, Tamil Nadu | SYNHA Technologies</title>
        <meta name="description" content="Independent digital agency in Chennai, Tamil Nadu — websites, WhatsApp automation, full-stack apps, AI integrations, Google My Business, and digital ID cards. Ships in weeks, not months." />
        <meta name="keywords" content="digital agency Chennai, website development Chennai, WhatsApp automation India, full-stack development, AI integration, Google My Business optimization, React development agency" />
        <link rel="canonical" href="https://synha.tech/" />
        {/* Single @graph block — all schemas combined, avoids react-helmet-async drop */}
        <script type="application/ld+json">
          {JSON.stringify(graphSchema(
            generateOrganizationSchema(),
            generateLocalBusinessSchema(),
            generateWebSiteSchema(),
            generateFAQSchema(faqs.slice(0, 8)),
          ))}
        </script>
      </Helmet>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative w-full min-h-[100dvh] flex flex-col justify-end overflow-hidden bg-background"
        style={{ perspective: "1000px" }}
      >

        {/* Animated background — two glow blobs, a scrolling tech grid, and drifting service icons */}
        <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <div
            className="hero-grid"
            style={parallaxLayerStyle(pointer, { strength: 6, tilt: 0 })}
          />

          <div
            className="absolute inset-0"
            style={parallaxLayerStyle(pointer, { strength: 36, tilt: 3 })}
          >
            <div className="hero-orb hero-orb-1" />
          </div>
          <div
            className="absolute inset-0"
            style={parallaxLayerStyle(pointer, { strength: 22, tilt: 2 })}
          >
            <div className="hero-orb hero-orb-2" />
          </div>

          {/* Service icons — hidden on small screens to avoid crowding the headline */}
          <div className="hidden sm:block absolute inset-0">
            <HeroServiceIcons style={parallaxLayerStyle(pointer, { strength: 10, tilt: 1 })} />
          </div>
        </div>

        {/* Trailing cursor glow — system cursor stays visible, this just adds a following accent */}
        <CursorTrail targetRef={heroRef} />

        {/* Top location line */}
        <div className="container-wide relative z-10 pt-10 md:pt-16">
          <p className="font-mono text-xs text-muted-foreground/70 animate-fade-in tracking-widest" style={{ animationDelay: "0.05s" }}>
            Chennai, India — Independent agency
          </p>
        </div>

        {/* Giant headline — single line, fills viewport width */}
        <div className="container-wide relative z-10 flex-1 flex flex-col justify-center py-8 md:py-12">
          <h1
            className="font-display font-bold leading-[0.9] tracking-[-0.04em] text-foreground animate-fade-in-up"
            style={{
              fontSize: "clamp(1.75rem, 7vw, 6rem)",
              animationDelay: "0.1s",
            }}
          >
            <span className="sr-only">SYNHA Technologies: Digital Agency Chennai — </span>
            Ideas that{" "}
            <span className="text-accent">
              <span
                className="inline-block font-black"
                style={{ fontSize: "1.8em", transform: "translateY(0.05em)" }}
              >
                s
              </span>
              hip.
            </span>
          </h1>
        </div>

        {/* Bottom strip — description + CTA */}
        <div className="container-wide relative z-10 pb-12 md:pb-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 border-t border-separator pt-8">
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-sm animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Chennai's independent agency for founders who need it built right and shipped fast — no middle layer, no retainer traps.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Link
                to="/contact"
                className="group btn-spring inline-flex items-center justify-between gap-4 text-sm uppercase tracking-widest font-mono bg-foreground text-background pl-7 pr-2 py-2 hover:bg-accent hover:text-white"
              >
                <span>Start a project</span>
                <span className="w-8 h-8 rounded-full bg-background/15 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
              <Link
                to="/work"
                className="btn-spring inline-flex items-center gap-2 text-sm uppercase tracking-widest font-mono border border-foreground/25 hover:border-foreground px-7 py-4 text-foreground"
              >
                Our work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE STRIP ────────────────────────────────────────────────── */}
      <section className="border-y border-separator overflow-hidden py-4 marquee-track" aria-hidden="true">
        <div className="flex whitespace-nowrap animate-marquee select-none">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="font-mono text-xs md:text-sm uppercase tracking-[0.3em] text-muted-foreground mx-8">
              Websites <span className="text-accent">/</span> WhatsApp Automations <span className="text-accent">/</span> Full-Stack Apps <span className="text-accent">/</span> AI Integrations <span className="text-accent">/</span> Google My Business <span className="text-accent">/</span> Digital ID Cards <span className="text-accent">/</span>
            </span>
          ))}
        </div>
      </section>

      {/* ── PROOF STRIP ──────────────────────────────────────────────────── */}
      <section className="container-wide py-12 md:py-16 border-b border-separator">
        <p className="text-muted-foreground text-base md:text-lg leading-relaxed reveal">
          <span className="text-foreground font-semibold">47+ projects shipped</span> across websites,
          automations, full-stack apps, and AI integrations —{" "}
          <span className="text-foreground font-semibold">average delivery 2–4 weeks</span>, fixed price, no retainers.
        </p>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────────────────── */}
      <section className="container-wide pt-16 md:pt-24 pb-24 md:pb-32">
        <div className="flex items-baseline justify-between mb-16 reveal">
          <h2 className="text-headline">What we do</h2>
        </div>

        <div className="border-t border-separator">
          {homeServices.map((s, i) => (
            <Link
              key={s.no}
              to={`/services?type=${s.id}`}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} group flex items-start gap-6 md:gap-12 border-b border-separator py-8 md:py-10 hover:bg-secondary/60 transition-colors duration-300 px-4 md:px-6 -mx-4 md:-mx-6`}
            >
              {/* Giant decorative number */}
              <span
                className="font-display font-bold text-muted-foreground/20 group-hover:text-accent/25 transition-colors duration-500 leading-none shrink-0 hidden md:block"
                style={{ fontSize: "clamp(3rem, 6vw, 5rem)", letterSpacing: "-0.04em" }}
                aria-hidden="true"
              >
                {s.no}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs text-muted-foreground md:hidden">{s.no}</span>
                  <h3
                    className="font-display font-semibold text-foreground group-hover:text-accent transition-colors duration-300"
                    style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)", letterSpacing: "-0.02em" }}
                  >
                    {s.title}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed max-w-lg text-sm md:text-base">{s.desc}</p>
              </div>

              <ArrowUpRight
                size={22}
                className="text-muted-foreground/40 group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300 shrink-0 mt-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURED WORK ────────────────────────────────────────────────── */}
      <section className="container-wide border-t border-separator pt-16 md:pt-24 pb-24 md:pb-32">
        <div className="flex items-baseline justify-between mb-12 reveal">
          <h2 className="text-headline">Selected work</h2>
          <Link
            to="/work"
            className="btn-spring text-sm uppercase tracking-widest font-mono hover:text-accent transition-colors inline-flex items-center gap-2"
          >
            All projects <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {featured.map((p, i) => (
            <Link
              key={p.id}
              to={`/work/${p.id}`}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} group block ${i % 2 === 1 ? "md:mt-20" : ""}`}
            >
              {/* Image container — taller ratio for more impact */}
              <div className="overflow-hidden bg-secondary mb-5 relative" style={{ aspectRatio: "3/2" }}>
                <img
                  src={p.coverImage}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.06] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-500" />
                {/* Category badge on hover */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-mono text-[10px] uppercase tracking-widest bg-background/90 backdrop-blur-sm px-3 py-1.5">
                    {p.category}
                  </span>
                </div>
              </div>

              <div className="flex items-baseline justify-between">
                <div>
                  <h3
                    className="font-display font-semibold group-hover:text-accent transition-colors duration-300"
                    style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-label mt-1">{p.category}</p>
                </div>
                <span className="font-mono text-sm text-muted-foreground">{p.year}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS — full-width editorial ──────────────────────────── */}
      <section className="border-t border-separator">
        {[
          {
            quote: "We needed the site live before our investor demo. SYNHA delivered a full redesign in 11 days. Clean, fast, and no hand-holding required from our side.",
            name: "Karthik R.",
            role: "Co-founder, SaaS startup",
            stat: "11 days",
          },
          {
            quote: "The WhatsApp bot handles 80% of our order queries automatically now. Our support load dropped overnight. Worth every rupee.",
            name: "Priya M.",
            role: "Owner, Retail chain",
            stat: "80% automated",
          },
          {
            quote: "Our GMB ranking went from page 3 to the local 3-pack within six weeks. We're getting walk-ins who found us on Google Maps for the first time.",
            name: "Dr. Suresh V.",
            role: "Director, Apex Clinics",
            stat: "6 weeks",
          },
        ].map((t, i) => (
          <div key={i} className="reveal border-b border-separator">
            <div className="container-wide py-10 md:py-14 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:gap-20 items-end">
              <blockquote
                className="font-display font-semibold text-foreground leading-[1.15] tracking-[-0.02em]"
                style={{ fontSize: "clamp(1.3rem, 2.5vw, 2rem)" }}
              >
                "{t.quote}"
                <footer className="mt-4 font-sans font-normal text-sm text-muted-foreground not-italic tracking-normal" style={{ fontSize: "0.875rem" }}>
                  — {t.name}, <span>{t.role}</span>
                </footer>
              </blockquote>
              <p
                className="font-display font-bold text-accent shrink-0 leading-none"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.04em" }}
                aria-hidden="true"
              >
                {t.stat}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* ── FROM THE BLOG — Principle 7: cross-page fuel injection ─────── */}
      {posts.length > 0 && (
        <section className="container-wide border-t border-separator pt-16 md:pt-24 pb-16 md:pb-20 reveal">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="text-headline">From the blog</h2>
            <Link
              to="/blog"
              className="btn-spring text-sm uppercase tracking-widest font-mono hover:text-accent transition-colors inline-flex items-center gap-2"
            >
              All articles <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="border-t border-separator">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-10 border-b border-separator py-6 md:py-7 hover:bg-secondary/30 -mx-4 px-4 transition-colors duration-200"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50 shrink-0 sm:w-28">
                  {post.category}
                </span>
                <div className="flex-1 min-w-0">
                  <span
                    className="font-display font-semibold text-foreground tracking-[-0.02em] leading-snug group-hover:text-accent transition-colors duration-200"
                    style={{ fontSize: "clamp(1rem, 1.8vw, 1.25rem)" }}
                  >
                    {post.title}
                  </span>
                </div>
                <span className="font-mono text-xs text-muted-foreground/40 shrink-0 hidden md:block">
                  {post.readTime} min
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <FAQSection />

      {/* ── CTA — inverted dark section ──────────────────────────────────── */}
      <section className="bg-foreground text-background">
        <div className="container-wide py-24 md:py-36">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
            <div>
              <h2
                className="font-display font-bold text-background leading-[0.9] tracking-[-0.04em] reveal"
                style={{ fontSize: "clamp(2.8rem, 8vw, 7rem)" }}
              >
                Let's build{" "}<br />
                your vision<span style={{ color: "hsl(16 80% 62%)" }}>.</span>
              </h2>
            </div>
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

export default Index;
