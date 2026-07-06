import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
import { projects } from "@/data/projects";
import { generateArticleSchema, generateBreadcrumbSchema, formatSchemaDate } from "@/utils/seo";

const Project = () => {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  const prevProject = index > 0 ? projects[index - 1] : null;
  const nextProject = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <Layout noPadding>
      <Helmet>
        <title>{project.title} — {project.category} Case Study | SYNHA Technologies</title>
        <meta name="description" content={project.description?.slice(0, 155)} />
        <link rel="canonical" href={`https://synha.tech/work/${project.id}`} />
        <script type="application/ld+json">
          {JSON.stringify(generateArticleSchema({
            title: project.title,
            description: project.description,
            image: `https://synha.tech${project.coverImage}`,
            datePublished: formatSchemaDate(project.year),
            url: `https://synha.tech/work/${project.id}`,
            author: "SYNHA Technologies",
          }))}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(generateBreadcrumbSchema([
            { name: "Home", url: "https://synha.tech/" },
            { name: "Work", url: "https://synha.tech/work" },
            { name: project.title, url: `https://synha.tech/work/${project.id}` },
          ]))}
        </script>
      </Helmet>

      {/* ── HERO — full-screen cover ───────────────────────────────────────── */}
      <section className="relative h-dvh overflow-hidden">
        <img
          src={project.coverImage}
          alt={`${project.title} — ${project.category} project by SYNHA Technologies`}
          width={1920}
          height={1080}
          fetchpriority="high"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Gradient overlay — bottom-heavy so title reads on any image */}
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{ background: "linear-gradient(to bottom, hsl(var(--background)/0.15) 0%, hsl(var(--background)/0.6) 60%, hsl(var(--background)/0.92) 100%)" }}
        />

        {/* Back nav */}
        <div className="absolute top-0 left-0 right-0 z-20 pt-5 container-wide">
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-foreground/70 hover:text-foreground transition-colors group"
          >
            <ArrowLeft size={13} className="group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
            All work
          </Link>
        </div>

        {/* Title — bottom-anchored */}
        <div className="absolute bottom-0 left-0 right-0 z-10 container-wide pb-12 md:pb-16">
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase tracking-widest px-3 py-1 border border-foreground/30 text-foreground/70 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1
            className="font-display font-bold text-foreground leading-[0.9] tracking-[-0.04em] animate-fade-in"
            style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}
          >
            {project.title}
          </h1>
          <p className="font-mono text-xs text-foreground/50 mt-4">{project.year} · {project.client}</p>
        </div>
      </section>

      {/* ── OVERVIEW ──────────────────────────────────────────────────────── */}
      <section className="container-wide py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 md:gap-20">

          {/* Sidebar */}
          <div className="border-t border-separator pt-6 lg:pt-2 space-y-0">
            {[
              { label: "Client", value: project.client },
              { label: "Year",   value: String(project.year) },
              { label: "Type",   value: project.category },
            ].map(({ label, value }) => (
              <div key={label} className="flex gap-6 items-baseline border-b border-separator py-4">
                <span className="font-mono text-xs text-muted-foreground/60 w-10 shrink-0">{label}</span>
                <span className="text-foreground text-sm">{value}</span>
              </div>
            ))}
            <div className="flex gap-6 items-start pt-4">
              <span className="font-mono text-xs text-muted-foreground/60 w-10 shrink-0 pt-0.5">Tags</span>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs border border-separator px-3 py-1 font-mono text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Narrative */}
          <div className="space-y-12">
            {/* Lead description */}
            <p
              className="font-display font-semibold text-foreground leading-[1.2] tracking-[-0.02em]"
              style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)" }}
            >
              {project.description}
            </p>

            {/* Challenge */}
            <div>
              <h2 className="font-display font-semibold text-foreground mb-4 tracking-[-0.02em]" style={{ fontSize: "clamp(1rem, 1.5vw, 1.2rem)" }}>
                The challenge
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                {project.challenge}
              </p>
            </div>

            {/* Approach */}
            <div>
              <h2 className="font-display font-semibold text-foreground mb-4 tracking-[-0.02em]" style={{ fontSize: "clamp(1rem, 1.5vw, 1.2rem)" }}>
                Our approach
              </h2>
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                {project.approach}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ───────────────────────────────────────────────────────── */}
      {project.images.length > 0 && (
        <section className="container-wide pb-16 md:pb-20">
          <div className="grid grid-cols-1 gap-4 md:gap-6">
            {project.images.map((image, i) => (
              <div
                key={i}
                className="image-reveal overflow-hidden"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <img
                  src={image}
                  alt={`${project.title} — ${project.category} screenshot ${i + 1}`}
                  width={1200}
                  height={800}
                  loading={i === 0 ? "eager" : "lazy"}
                  className="w-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── OUTCOME ───────────────────────────────────────────────────────── */}
      <section className="bg-foreground text-background">
        <div className="container-wide py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            <p
              className="font-display font-bold leading-[0.9] tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", color: "hsl(16 80% 62%)" }}
            >
              {project.outcomeStat}
            </p>
            <div>
              <p className="text-background/70 text-lg leading-relaxed">{project.outcome}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEXT / PREV NAVIGATION ────────────────────────────────────────── */}
      <section className="border-t border-separator">
        <div className="grid grid-cols-1 sm:grid-cols-2">

          {prevProject ? (
            <Link
              to={`/work/${prevProject.id}`}
              className="group block border-b sm:border-b-0 sm:border-r border-separator p-8 md:p-12 hover:bg-secondary/40 transition-colors duration-300"
            >
              <p className="text-label mb-4 flex items-center gap-2">
                <ArrowLeft size={12} aria-hidden="true" /> Previous
              </p>
              <p
                className="font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300 leading-tight tracking-[-0.02em]"
                style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}
              >
                {prevProject.title}
              </p>
              <p className="text-label mt-2">{prevProject.category}</p>
            </Link>
          ) : (
            <Link
              to="/work"
              className="group block border-b sm:border-b-0 sm:border-r border-separator p-8 md:p-12 hover:bg-secondary/40 transition-colors duration-300"
            >
              <p className="text-label mb-4 flex items-center gap-2">
                <ArrowLeft size={12} aria-hidden="true" /> All work
              </p>
              <p
                className="font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300 leading-tight tracking-[-0.02em]"
                style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}
              >
                View all projects
              </p>
            </Link>
          )}

          {nextProject ? (
            <Link
              to={`/work/${nextProject.id}`}
              className="group block p-8 md:p-12 text-right hover:bg-secondary/40 transition-colors duration-300"
            >
              <p className="text-label mb-4 flex items-center justify-end gap-2">
                Next <ArrowRight size={12} aria-hidden="true" />
              </p>
              <p
                className="font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300 leading-tight tracking-[-0.02em]"
                style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}
              >
                {nextProject.title}
              </p>
              <p className="text-label mt-2">{nextProject.category}</p>
            </Link>
          ) : (
            <Link
              to="/contact"
              className="group block p-8 md:p-12 text-right hover:bg-secondary/40 transition-colors duration-300"
            >
              <p className="text-label mb-4 flex items-center justify-end gap-2">
                Start yours <ArrowRight size={12} aria-hidden="true" />
              </p>
              <p
                className="font-display font-bold text-foreground group-hover:text-accent transition-colors duration-300 leading-tight tracking-[-0.02em]"
                style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.8rem)" }}
              >
                Work with us
              </p>
              <p className="text-label mt-2">Get in touch</p>
            </Link>
          )}

        </div>
      </section>

    </Layout>
  );
};

export default Project;
