import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/Layout";

const NotFound = () => {
  return (
    <Layout>
      <Helmet>
        <title>Page Not Found — SYNHA Technologies</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="container-wide py-24 md:py-36 flex flex-col justify-center min-h-[calc(100vh-160px)]">
        <p
          className="font-display font-bold text-foreground/8 leading-none tracking-[-0.04em] select-none mb-12"
          style={{ fontSize: "clamp(8rem, 30vw, 24rem)" }}
          aria-hidden="true"
        >
          404
        </p>
        <div className="border-t border-separator pt-10 max-w-lg">
          <h1 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] mb-4">
            Page not found<span className="text-accent">.</span>
          </h1>
          <p className="text-muted-foreground leading-relaxed mb-10">
            This page doesn't exist or may have moved. Head back to the homepage.
          </p>
          <Link
            to="/"
            className="group btn-spring inline-flex items-center gap-3 text-sm uppercase tracking-widest font-mono border border-foreground px-6 py-3 hover:bg-foreground hover:text-background transition-colors"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
