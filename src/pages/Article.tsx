import { useParams, Navigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, Link2, Linkedin, Twitter } from "lucide-react";
import { Layout } from "@/components/Layout";
import { posts } from "@/data/posts";
import { generateArticleSchema, generateBreadcrumbSchema } from "@/utils/seo";
import { useEffect, useState, useRef, useCallback } from "react";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const extractToc = (body: string) =>
  body
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => ({ text: l.slice(3), id: slugify(l.slice(3)) }));

const inlineMarkdown = (text: string): string =>
  text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(
      /`(.+?)`/g,
      '<code class="font-mono text-sm bg-secondary px-1.5 py-0.5 rounded">$1</code>'
    );

// Mid-article CTA — injected after 2nd H2 (peak trust moment)
const MidArticleCta = ({ service }: { service: string }) => (
  <div className="my-10 border border-separator bg-secondary/40 p-6 md:p-8 not-prose">
    <p className="font-display font-semibold text-foreground tracking-[-0.02em] mb-2 text-lg md:text-xl">
      Sound familiar?
    </p>
    <p className="text-muted-foreground text-sm leading-relaxed mb-5">
      We've shipped {service} projects like this for Chennai businesses — fixed price, in 2–4 weeks. No retainers.
    </p>
    <Link
      to="/contact"
      className="group inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest bg-foreground text-background px-5 py-3 hover:bg-accent transition-colors duration-200"
    >
      Start a project
      <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
    </Link>
  </div>
);

// Callout / tip box — rendered from "> " blockquote syntax in markdown
const CalloutBox = ({ text }: { text: string }) => (
  <div className="my-8 border-l-[3px] border-accent pl-5 py-1 bg-accent/5">
    <p
      className="text-foreground/80 leading-relaxed text-base italic"
      dangerouslySetInnerHTML={{ __html: inlineMarkdown(text) }}
    />
  </div>
);

const renderMarkdown = (md: string, midCta: React.ReactNode): React.ReactNode[] => {
  const lines = md.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let h2Count = 0;
  let midInserted = false;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      const text = line.slice(3);
      const id = slugify(text);
      h2Count++;

      if (h2Count === 2 && !midInserted) {
        elements.push(<div key="mid-cta">{midCta}</div>);
        midInserted = true;
      }

      elements.push(
        <h2
          key={i}
          id={id}
          className="font-display font-semibold text-foreground tracking-[-0.02em] mt-12 mb-4 scroll-mt-28"
          style={{ fontSize: "clamp(1.2rem, 2vw, 1.6rem)" }}
        >
          {text}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={i}
          id={slugify(line.slice(4))}
          className="font-display font-semibold text-foreground tracking-[-0.02em] mt-8 mb-3 text-lg scroll-mt-28"
        >
          {line.slice(4)}
        </h3>
      );
      i++;
      continue;
    }

    // Blockquote → styled callout box
    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      elements.push(<CalloutBox key={`quote-${i}`} text={quoteLines.join(" ")} />);
      continue;
    }

    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      const rows = tableLines.filter((l) => !/^\|[-\s|]+\|$/.test(l.trim()));
      elements.push(
        <div key={`table-${i}`} className="overflow-x-auto my-8">
          <table className="w-full text-sm border-collapse">
            <tbody>
              {rows.map((row, ri) => {
                const cells = row.split("|").slice(1, -1).map((c) => c.trim());
                const Tag = ri === 0 ? "th" : "td";
                return (
                  <tr key={ri} className="border-b border-separator">
                    {cells.map((cell, ci) => (
                      <Tag
                        key={ci}
                        className={`py-3 pr-6 text-left ${
                          ri === 0
                            ? "font-mono text-xs uppercase tracking-widest text-muted-foreground"
                            : "text-foreground"
                        }`}
                      >
                        {cell}
                      </Tag>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-5 space-y-2 list-none">
          {items.map((item, ii) => (
            <li key={ii} className="flex gap-3 text-muted-foreground leading-relaxed">
              <span className="text-accent mt-1.5 shrink-0 text-xs">▸</span>
              <span dangerouslySetInnerHTML={{ __html: inlineMarkdown(item) }} />
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (line.trim() === "") {
      i++;
      continue;
    }

    elements.push(
      <p
        key={i}
        className="text-foreground/80 leading-relaxed text-base md:text-lg my-5"
        dangerouslySetInnerHTML={{ __html: inlineMarkdown(line) }}
      />
    );
    i++;
  }

  return elements;
};

// Sticky ToC sidebar (desktop)
const TocSidebar = ({
  items,
  activeId,
}: {
  items: { text: string; id: string }[];
  activeId: string;
}) => {
  if (items.length === 0) return null;
  return (
    <nav aria-label="Table of contents" className="space-y-1">
      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50 mb-4 pb-3 border-b border-separator">
        Contents
      </p>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={`block text-sm leading-snug py-1.5 border-l-2 pl-3 transition-all duration-200 ${
            activeId === item.id
              ? "border-accent text-foreground font-medium"
              : "border-transparent text-muted-foreground hover:text-foreground hover:border-separator"
          }`}
        >
          {item.text}
        </a>
      ))}
    </nav>
  );
};

// Social share buttons
const ShareButtons = ({ title, url }: { title: string; url: string }) => {
  const [copied, setCopied] = useState(false);

  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [url]);

  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;

  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/40 mr-1">Share</span>
      <a
        href={linkedinUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className="p-2 border border-separator text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors duration-200"
      >
        <Linkedin size={14} />
      </a>
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X / Twitter"
        className="p-2 border border-separator text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors duration-200"
      >
        <Twitter size={14} />
      </a>
      <button
        onClick={copyLink}
        aria-label="Copy link"
        className="p-2 border border-separator text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors duration-200"
      >
        {copied ? (
          <span className="font-mono text-[10px] text-accent px-1">Copied!</span>
        ) : (
          <Link2 size={14} />
        )}
      </button>
    </div>
  );
};

// Breadcrumbs
const Breadcrumbs = ({ category, title }: { category: string; title: string }) => (
  <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground/50 flex-wrap">
    <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
    <span>/</span>
    <Link to="/blog" className="hover:text-foreground transition-colors">Blog</Link>
    <span>/</span>
    <span className="text-muted-foreground/70">{category}</span>
    <span>/</span>
    <span className="text-muted-foreground truncate max-w-[200px]">{title}</span>
  </nav>
);

const Article = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  const articleRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrolled = el.scrollTop;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!post) return;
    const toc = extractToc(post.body);
    if (toc.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );

    toc.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [post]);

  if (!post) return <Navigate to="/blog" replace />;

  const toc = extractToc(post.body);
  const articleUrl = `https://synha.tech/blog/${post.slug}`;

  const related = posts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  const moreToRead =
    related.length > 0
      ? related
      : posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const serviceMap: Record<string, string> = {
    Pricing: "website and app",
    Technical: "development",
    Strategy: "digital growth",
    WhatsApp: "WhatsApp automation",
    SEO: "SEO and content",
  };
  const serviceLabel = serviceMap[post.category] ?? "digital";
  const midCta = <MidArticleCta service={serviceLabel} />;

  const authorName = post.author?.name ?? "Ram Rishikesh";
  const authorRole = post.author?.role ?? "Founder, SYNHA Technologies";
  const authorInitials = authorName.split(" ").map(w => w[0]).join("").slice(0, 2);

  return (
    <Layout>
      <Helmet>
        <title>{post.title} | SYNHA Technologies Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={articleUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={articleUrl} />
        <script type="application/ld+json">
          {JSON.stringify(
            generateArticleSchema({
              title: post.title,
              description: post.excerpt,
              image: post.coverImage ?? "https://synha.tech/og-default.jpg",
              datePublished: post.publishedAt,
              dateModified: post.updatedAt ?? post.publishedAt,
              url: articleUrl,
              author: authorName,
              authorUrl: "https://synha.tech/about",
            })
          )}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(
            generateBreadcrumbSchema([
              { name: "Home", url: "https://synha.tech/" },
              { name: "Blog", url: "https://synha.tech/blog" },
              { name: post.title, url: articleUrl },
            ])
          )}
        </script>
      </Helmet>

      {/* Reading progress bar */}
      <div
        className="fixed top-0 left-0 z-[51] h-[3px] bg-accent transition-none"
        style={{ width: `${progress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      />

      {/* Breadcrumbs + back nav */}
      <div className="container-wide pt-20 md:pt-28 pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-foreground/60 hover:text-foreground transition-colors group"
        >
          <ArrowLeft
            size={13}
            className="group-hover:-translate-x-0.5 transition-transform"
            aria-hidden="true"
          />
          All articles
        </Link>
        <Breadcrumbs category={post.category} title={post.title} />
      </div>

      {/* Article header */}
      <header className="container-wide pt-8 pb-10 md:pb-14 border-b border-separator">
        <div className="max-w-3xl">
          {/* Category + updated badge */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="font-mono text-xs text-muted-foreground/60 uppercase tracking-widest border border-separator px-2.5 py-1">
              {post.category}
            </span>
            {post.updatedAt && (
              <span className="font-mono text-xs text-accent/80 border border-accent/30 px-2.5 py-1">
                Updated {formatDate(post.updatedAt)}
              </span>
            )}
          </div>

          {/* Title */}
          <h1
            className="font-display font-bold text-foreground leading-[1.05] tracking-[-0.03em] mb-5"
            style={{ fontSize: "clamp(1.8rem, 5vw, 3.5rem)" }}
          >
            {post.title}
          </h1>

          {/* Excerpt */}
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mb-8">
            {post.excerpt}
          </p>

          {/* Author + meta bar — SEMrush style: author above fold */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pt-6 border-t border-separator">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center shrink-0 font-display font-bold text-background text-sm select-none">
                {authorInitials}
              </div>
              <div>
                <Link to="/about" className="font-display font-semibold text-foreground text-sm hover:text-accent transition-colors">
                  {authorName}
                </Link>
                <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground/50 mt-0.5">
                  <span>{authorRole}</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:items-end gap-2">
              <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground/50">
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                <span>·</span>
                <span>{post.readTime} min read</span>
              </div>
              <ShareButtons title={post.title} url={articleUrl} />
            </div>
          </div>
        </div>
      </header>

      {/* Article body — two-column layout with sticky ToC */}
      <div className="container-wide py-12 md:py-16" ref={articleRef}>
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 lg:gap-20 items-start">

          {/* Sticky ToC sidebar (desktop) */}
          {toc.length > 0 && (
            <aside className="hidden lg:block lg:sticky lg:top-28">
              <TocSidebar items={toc} activeId={activeId} />
            </aside>
          )}

          {/* Article body */}
          <article className="min-w-0 max-w-2xl">

            {/* Mobile ToC */}
            {toc.length > 0 && (
              <details className="lg:hidden mb-8 border border-separator p-4 group">
                <summary className="font-mono text-xs uppercase tracking-widest text-muted-foreground cursor-pointer list-none flex items-center justify-between">
                  <span>Contents</span>
                  <span className="text-muted-foreground/40 group-open:rotate-180 transition-transform duration-200">▾</span>
                </summary>
                <nav className="mt-4 space-y-1">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block text-sm text-muted-foreground hover:text-foreground py-1 transition-colors"
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </details>
            )}

            {renderMarkdown(post.body, midCta)}

            {/* Share buttons — repeated at end of article (SEMrush pattern) */}
            <div className="mt-12 pt-8 border-t border-separator">
              <ShareButtons title={post.title} url={articleUrl} />
            </div>

            {/* Author bio — E-E-A-T */}
            <div className="mt-8 p-6 border border-separator bg-secondary/30 flex items-start gap-5">
              <div className="w-11 h-11 rounded-full bg-foreground flex items-center justify-center shrink-0 font-display font-bold text-background text-sm select-none">
                {authorInitials}
              </div>
              <div>
                <p className="font-display font-semibold text-foreground text-sm mb-0.5">
                  {authorName}
                </p>
                <p className="font-mono text-xs text-muted-foreground/60 mb-3">
                  {authorRole}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Builds websites, WhatsApp automations, full-stack apps, and AI integrations
                  for businesses across Tamil Nadu. Fixed price, shipped in weeks.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 mt-3 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  About the author <ArrowRight size={11} />
                </Link>
              </div>
            </div>

          </article>
        </div>
      </div>

      {/* Related articles */}
      {moreToRead.length > 0 && (
        <section className="container-wide border-t border-separator py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/50 mb-8">
            Read next
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-separator">
            {moreToRead.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="group border-b md:border-b-0 md:border-r border-separator last:border-0 py-8 md:pr-8 md:last:pr-0 md:pl-8 md:first:pl-0 hover:opacity-70 transition-opacity duration-200"
              >
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50 mb-3 block">
                  {p.category} · {p.readTime} min
                </span>
                <h3
                  className="font-display font-semibold text-foreground tracking-[-0.02em] leading-snug group-hover:text-accent transition-colors duration-200"
                  style={{ fontSize: "clamp(1rem, 1.5vw, 1.2rem)" }}
                >
                  {p.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="bg-foreground text-background">
        <div className="container-wide py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-background/40 mb-4">
                Ready to start?
              </p>
              <p
                className="font-display font-bold text-background leading-[0.95] tracking-[-0.04em]"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
              >
                Let's build it<span style={{ color: "hsl(16 80% 62%)" }}>.</span>
              </p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 px-7 py-4 bg-background text-foreground text-xs font-mono uppercase tracking-widest hover:bg-accent hover:text-white transition-colors duration-200 shrink-0"
            >
              Start a project
              <ArrowRight
                size={13}
                className="group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Article;
