import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ProjectListItem } from "@/components/ProjectListItem";
import { projects } from "@/data/projects";
import { generateBreadcrumbSchema } from "@/utils/seo";

const Work = () => {
  return (
    <Layout>
      <Helmet>
        <title>Portfolio & Case Studies — Web Development, WhatsApp Bots, AI Projects | SYNHA</title>
        <meta name="description" content="Selected projects from SYNHA Technologies: websites, WhatsApp automations, full-stack apps, and AI integrations for businesses across India." />
        <meta name="keywords" content="web development portfolio, WhatsApp automation case studies, AI integration projects, full-stack application examples, Chennai digital agency portfolio" />
        <link rel="canonical" href="https://synha.tech/work" />
        <script type="application/ld+json">
          {JSON.stringify(generateBreadcrumbSchema([
            { name: "Home", url: "https://synha.tech/" },
            { name: "Work", url: "https://synha.tech/work" },
          ]))}
        </script>
      </Helmet>

      {/* Header */}
      <section className="container-wide pt-20 md:pt-32 pb-0">
        <h1
          className="font-display font-bold text-foreground leading-[0.9] tracking-[-0.04em] mb-16 md:mb-20 animate-fade-in-up"
          style={{ fontSize: "clamp(4rem, 14vw, 13rem)" }}
        >
          Work<span className="text-accent">.</span>
        </h1>

        {/* Editorial hook — two column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 border-t border-separator pt-12 pb-16 md:pb-24">
          <div className="flex items-start gap-8">
            <div className="shrink-0">
              <p
                className="font-display font-bold text-foreground leading-none tracking-[-0.04em]"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
              >
                47<span className="text-accent">+</span>
              </p>
              <p className="text-label mt-1">projects shipped</p>
            </div>
            <div className="w-px self-stretch bg-separator shrink-0 hidden sm:block" aria-hidden="true" />
            <div className="shrink-0">
              <p
                className="font-display font-bold text-foreground leading-none tracking-[-0.04em]"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
              >
                6
              </p>
              <p className="text-label mt-1">disciplines</p>
            </div>
          </div>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed self-end">
            Websites, automations, full-stack apps, AI integrations, GMB work,
            and digital ID cards — each one started with a real problem and a
            tight deadline.
          </p>
        </div>
      </section>

      {/* Project List */}
      <section className="pb-24">
        {projects.map((project, index) => (
          <ProjectListItem
            key={project.id}
            id={project.id}
            title={project.title}
            tags={project.tags}
            year={project.year}
            image={project.coverImage}
            index={index}
          />
        ))}
      </section>

      {/* CTA — light editorial, distinct from inverted dark CTAs on other pages */}
      <section className="border-t border-separator bg-secondary/30">
        <div className="container-wide py-20 md:py-28">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
            <h2
              className="font-display font-bold text-foreground leading-[0.9] tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
            >
              Ready to{" "}<br />
              build yours<span className="text-accent">?</span>
            </h2>
            <div className="shrink-0">
              <Link
                to="/contact"
                className="group btn-spring inline-flex items-center justify-between gap-4 text-sm uppercase tracking-widest font-mono bg-foreground text-background pl-7 pr-2 py-2 hover:bg-accent"
              >
                <span>Start a project</span>
                <span className="w-8 h-8 rounded-full bg-background/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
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

export default Work;
