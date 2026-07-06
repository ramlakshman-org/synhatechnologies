import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { posts, type Post } from "@/data/posts";
import { generateBreadcrumbSchema } from "@/utils/seo";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// Per-category accent colors for pills
const categoryStyle: Record<string, string> = {
  Pricing:   "bg-amber-50 text-amber-800 border-amber-200",
  Technical: "bg-violet-50 text-violet-800 border-violet-200",
  Strategy:  "bg-emerald-50 text-emerald-800 border-emerald-200",
  WhatsApp:  "bg-green-50 text-green-800 border-green-200",
  SEO:       "bg-blue-50 text-blue-800 border-blue-200",
};
const defaultCategoryStyle = "bg-secondary text-muted-foreground border-separator";

const CategoryPill = ({ category }: { category: string }) => (
  <span className={`inline-block font-mono text-[10px] uppercase tracking-widest border px-2.5 py-0.5 ${categoryStyle[category] ?? defaultCategoryStyle}`}>
    {category}
  </span>
);

const AuthorRow = ({ post, size = "sm" }: { post: Post; size?: "sm" | "xs" }) => {
  const name = post.author?.name ?? "Ram Rishikesh";
  const initials = name.split(" ").map(w => w[0]).join("").slice(0, 2);
  const dim = size === "xs" ? "w-6 h-6 text-[9px]" : "w-7 h-7 text-[10px]";
  return (
    <div className="flex items-center gap-2.5">
      <div className={`${dim} rounded-full bg-foreground flex items-center justify-center shrink-0 font-display font-bold text-background select-none`}>
        {initials}
      </div>
      <span className="font-mono text-xs text-muted-foreground/70">{name}</span>
      <span className="text-muted-foreground/30">·</span>
      <time dateTime={post.publishedAt} className="font-mono text-xs text-muted-foreground/50">
        {formatDate(post.publishedAt)}
      </time>
      <span className="text-muted-foreground/30">·</span>
      <span className="font-mono text-xs text-muted-foreground/50">{post.readTime} min</span>
    </div>
  );
};

// Visual panel — photo when available, styled label panel as fallback
const VisualPanel = ({ post, className = "" }: { post: Post; className?: string }) => {
  const v = post.visual;

  if (post.coverImage) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={post.coverImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        {/* Subtle category label overlay */}
        {v && (
          <div className="absolute inset-0 flex items-end p-4" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 60%)" }}>
            <span className="font-mono text-[10px] uppercase tracking-widest text-white/70 border border-white/20 px-2 py-0.5">
              {post.category}
            </span>
          </div>
        )}
      </div>
    );
  }

  // Fallback: styled color panel with large label
  return (
    <div
      className={`flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: v?.bg ?? "hsl(var(--secondary))" }}
    >
      <span
        className="font-display font-bold select-none leading-none tracking-[-0.06em]"
        style={{
          fontSize: "clamp(4rem, 14vw, 10rem)",
          color: v?.color ?? "hsl(var(--foreground) / 0.08)",
        }}
      >
        {v?.label ?? post.category.slice(0, 2).toUpperCase()}
      </span>
    </div>
  );
};

// ── Hero featured article ────────────────────────────────────────────────────
const FeaturedHero = ({ post }: { post: Post }) => (
  <Link
    to={`/blog/${post.slug}`}
    className="group grid grid-cols-1 lg:grid-cols-2 min-h-[460px] lg:min-h-[520px] border-b border-separator hover:opacity-95 transition-opacity duration-300"
  >
    {/* Left — dark panel with text */}
    <div className="bg-foreground text-background flex flex-col justify-between p-8 md:p-12 lg:p-16 order-2 lg:order-1">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono text-[10px] uppercase tracking-widest border border-background/20 text-background/50 px-2.5 py-0.5">
          {post.category}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-background/30">
          Featured
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <h2
          className="font-display font-bold text-background leading-[1.02] tracking-[-0.035em] mb-6 group-hover:opacity-90 transition-opacity"
          style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)" }}
        >
          {post.title}
        </h2>
        <p className="text-background/60 leading-relaxed text-base max-w-md mb-8">
          {post.excerpt}
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-background/10 flex items-center justify-center shrink-0 font-display font-bold text-background text-[10px] select-none">
            {(post.author?.name ?? "Ram Rishikesh").split(" ").map(w => w[0]).join("").slice(0, 2)}
          </div>
          <div className="font-mono text-xs text-background/50">
            {post.author?.name ?? "Ram Rishikesh"}
            <span className="mx-2 opacity-30">·</span>
            {formatDate(post.publishedAt)}
            <span className="mx-2 opacity-30">·</span>
            {post.readTime} min
          </div>
        </div>
        <ArrowRight
          size={16}
          className="text-background/40 group-hover:translate-x-1 group-hover:text-accent transition-all duration-300 shrink-0"
          aria-hidden="true"
        />
      </div>
    </div>

    {/* Right — visual panel */}
    <VisualPanel post={post} className="min-h-[240px] lg:min-h-0 order-1 lg:order-2" />
  </Link>
);

// ── Article card with visual panel (Stripe blog list style) ─────────────────
const ArticleCard = ({ post, showVisual }: { post: Post; showVisual: boolean }) => (
  <Link
    to={`/blog/${post.slug}`}
    className="group grid grid-cols-1 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] border-b border-separator hover:bg-secondary/30 transition-colors duration-200 -mx-4 px-4 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8"
  >
    {/* Text side */}
    <div className="py-8 md:py-10 md:pr-10">
      <div className="flex items-center gap-3 mb-4">
        <CategoryPill category={post.category} />
      </div>
      <h3
        className="font-display font-semibold text-foreground tracking-[-0.025em] leading-snug mb-3 group-hover:text-accent transition-colors duration-200"
        style={{ fontSize: "clamp(1.1rem, 2vw, 1.45rem)" }}
      >
        {post.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-lg">
        {post.excerpt}
      </p>
      <AuthorRow post={post} />
    </div>

    {/* Visual panel */}
    {showVisual && (
      <VisualPanel
        post={post}
        className="hidden md:flex min-h-[180px] my-6 md:my-8"
      />
    )}
  </Link>
);

// ── Two-up grid row (for 2 articles side-by-side without visuals) ────────────
const ArticleCompact = ({ post }: { post: Post }) => (
  <Link
    to={`/blog/${post.slug}`}
    className="group flex flex-col border-b border-separator py-8 hover:bg-secondary/20 transition-colors duration-200 -mx-4 px-4 md:mx-0 md:px-0"
  >
    <CategoryPill category={post.category} />
    <h3
      className="font-display font-semibold text-foreground tracking-[-0.02em] leading-snug mt-4 mb-3 group-hover:text-accent transition-colors duration-200"
      style={{ fontSize: "clamp(1rem, 1.8vw, 1.25rem)" }}
    >
      {post.title}
    </h3>
    <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
      {post.excerpt}
    </p>
    <AuthorRow post={post} size="xs" />
  </Link>
);

// ────────────────────────────────────────────────────────────────────────────
const Blog = () => {
  const allCategories = Array.from(new Set(posts.map(p => p.category)));
  const categories = ["All", ...allCategories];
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = posts.find(p => p.featured) ?? posts[0];
  const filtered = activeCategory === "All"
    ? posts
    : posts.filter(p => p.category === activeCategory);

  // Non-featured posts in filtered view
  const rest = filtered.filter(p => p.slug !== featured.slug || activeCategory !== "All");

  // Split: first N posts get full cards with visual, remaining go in compact grid
  const VISUAL_LIMIT = 2;
  const visualPosts = rest.slice(0, VISUAL_LIMIT);
  const compactPosts = rest.slice(VISUAL_LIMIT);

  return (
    <Layout>
      <Helmet>
        <title>Blog — Web Development, WhatsApp Automation & Growth | SYNHA Technologies</title>
        <meta name="description" content="Practical guides on websites, WhatsApp automation, AI integrations, and digital growth for businesses in Chennai and Tamil Nadu." />
        <meta property="og:title" content="Blog — SYNHA Technologies" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://synha.tech/blog" />
        <script type="application/ld+json">
          {JSON.stringify(generateBreadcrumbSchema([
            { name: "Home", url: "https://synha.tech/" },
            { name: "Blog", url: "https://synha.tech/blog" },
          ]))}
        </script>
      </Helmet>

      {/* Page header */}
      <section className="container-wide pt-20 md:pt-28 pb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <div>
          <h1
            className="font-display font-bold text-foreground leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.4rem, 7vw, 5.5rem)" }}
          >
            Thinking<span className="text-accent">.</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-md leading-relaxed text-sm">
            Practical writing on websites, WhatsApp automation, AI, and digital growth
            for founders in Tamil Nadu.
          </p>
        </div>

        {/* Category filter */}
        {categories.length > 2 && (
          <div className="flex flex-wrap gap-2 shrink-0">
            {categories.map(cat => {
              const count = cat === "All" ? posts.length : posts.filter(p => p.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-mono uppercase tracking-widest border transition-colors duration-200 ${
                    activeCategory === cat
                      ? "border-foreground bg-foreground text-background"
                      : "border-separator text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  }`}
                >
                  {cat}
                  <span className={`text-[10px] ${activeCategory === cat ? "opacity-50" : "opacity-40"}`}>{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {posts.length === 0 ? (
        <section className="container-wide py-16 border-t border-separator">
          <p className="text-muted-foreground">No articles yet — check back soon.</p>
        </section>
      ) : (
        <div className="border-t border-separator">

          {/* Stripe-style hero featured article */}
          {activeCategory === "All" && (
            <div className="container-wide px-0">
              <FeaturedHero post={featured} />
            </div>
          )}

          {/* Full cards with visual panel — first 2 non-featured */}
          {visualPosts.length > 0 && (
            <section className="container-wide">
              {visualPosts.map(post => (
                <ArticleCard key={post.slug} post={post} showVisual={!!post.visual} />
              ))}
            </section>
          )}

          {/* Compact 2-column grid for remaining posts */}
          {compactPosts.length > 0 && (
            <section className="container-wide">
              <div className="border-t border-separator pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 md:gap-x-16">
                  {compactPosts.map(post => (
                    <ArticleCompact key={post.slug} post={post} />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* When filtering a single category — just show full cards */}
          {activeCategory !== "All" && filtered.length === 0 && (
            <section className="container-wide py-16">
              <p className="text-muted-foreground text-sm">No articles in this category yet.</p>
            </section>
          )}

        </div>
      )}

      {/* Newsletter / loop back CTA */}
      <section className="container-wide border-t border-separator py-16 md:py-20 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="font-display font-semibold text-foreground text-xl md:text-2xl tracking-[-0.02em] mb-1">
              New articles, every two weeks.
            </p>
            <p className="text-muted-foreground text-sm">
              Practical guides on building, automating, and growing a business in Tamil Nadu.
              No fluff.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest border border-foreground px-6 py-3 hover:bg-foreground hover:text-background transition-colors duration-200 shrink-0"
          >
            Get in touch
            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <div className="pb-8 md:pb-16" />
    </Layout>
  );
};

export default Blog;
