import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";
import { Link } from "react-router-dom";
import { Mail, MessageCircle, MapPin, ArrowRight, Check } from "lucide-react";
import { generateBreadcrumbSchema } from "@/utils/seo";
import { posts } from "@/data/posts";

const serviceOptions = [
  "Website",
  "WhatsApp Automation",
  "Full-Stack App",
  "AI Integration",
  "Google My Business",
  "Digital ID Cards",
  "Other",
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Please enter a valid email.";
    if (!form.service) e.service = "Please select a service.";
    if (!form.message.trim()) e.message = "Please add a short message.";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    // TODO: replace with real submission (e.g. POST /api/contact or Resend)
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  };

  const field = (key: keyof typeof form, value: string) => {
    setForm(f => ({ ...f, [key]: value }));
    setErrors(er => ({ ...er, [key]: "" }));
  };

  const helmetMeta = (
    <Helmet>
      <title>Contact Us — Free Project Quote, Chennai & Tamil Nadu | SYNHA Technologies</title>
      <meta name="description" content="Start a project with SYNHA Technologies in Chennai, Tamil Nadu. Get in touch for websites, WhatsApp automation, full-stack apps, AI integration, or digital ID cards." />
      <meta name="keywords" content="contact SYNHA Technologies, get web development quote, WhatsApp automation inquiry, Chennai digital agency contact" />
      <link rel="canonical" href="https://synha.tech/contact" />
      <script type="application/ld+json">
        {JSON.stringify(generateBreadcrumbSchema([
          { name: "Home", url: "https://synha.tech/" },
          { name: "Contact", url: "https://synha.tech/contact" },
        ]))}
      </script>
    </Helmet>
  );

  if (submitted) {
    // Principle 6 — Post-conversion loop: keep warm leads engaged while they wait
    const suggestedPost = posts[0];
    return (
      <Layout>
        {helmetMeta}
        <section className="container-wide py-20 md:py-28 min-h-[calc(100vh-80px)] flex flex-col justify-center">
          <div className="max-w-xl animate-fade-in-up">

            {/* Confirmation */}
            <div className="flex items-start gap-5 mb-12 pb-12 border-b border-separator">
              <div className="relative inline-flex items-center justify-center w-12 h-12 shrink-0 mt-1">
                <div className="absolute inset-0 rounded-full bg-accent/15 animate-ping" aria-hidden="true" />
                <div className="relative w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                  <Check size={18} className="text-white" strokeWidth={3} />
                </div>
              </div>
              <div>
                <h1 className="font-display text-2xl md:text-3xl font-bold tracking-[-0.02em] mb-2">
                  Got it, {form.name.split(" ")[0]}.
                </h1>
                <p className="text-muted-foreground leading-relaxed">
                  We'll reply to{" "}
                  <span className="text-foreground font-medium">{form.email}</span>{" "}
                  within one business day — usually same day.
                </p>
              </div>
            </div>

            {/* Principle 6 — While you wait: article suggestion */}
            {suggestedPost && (
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/50 mb-5">
                  While you wait
                </p>
                <Link
                  to={`/blog/${suggestedPost.slug}`}
                  className="group block border border-separator p-6 hover:border-foreground/30 transition-colors duration-200"
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/50 mb-3 block">
                    {suggestedPost.category} · {suggestedPost.readTime} min read
                  </span>
                  <p
                    className="font-display font-semibold text-foreground tracking-[-0.02em] leading-snug group-hover:text-accent transition-colors duration-200 mb-2"
                    style={{ fontSize: "clamp(1rem, 2vw, 1.25rem)" }}
                  >
                    {suggestedPost.title}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {suggestedPost.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 mt-4 text-xs font-mono uppercase tracking-widest text-accent group-hover:gap-3 transition-all duration-200">
                    Read article <ArrowRight size={12} aria-hidden="true" />
                  </span>
                </Link>
              </div>
            )}

          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {helmetMeta}
      <section className="container-wide py-16 md:py-24">

        <div className="mb-12 md:mb-16 max-w-xl">
          <h1
            className="font-display font-bold text-foreground leading-[0.9] tracking-[-0.04em] mb-4"
            style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)" }}
          >
            <span className="sr-only">Contact SYNHA Technologies: </span>
            Let's build{" "}<br />
            something<span className="text-accent">.</span>
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            We read every message ourselves. No intake forms, no sales teams — just a reply within one business day.
          </p>
        </div>

        {/* Pricing signals — inline editorial */}
        <div className="mb-16 md:mb-20 border-t border-separator pt-10">
          <p className="text-muted-foreground text-base leading-relaxed max-w-2xl">
            Websites from <span className="text-foreground font-medium">₹50,000</span> ·
            WhatsApp automation from <span className="text-foreground font-medium">₹40,000</span> ·
            Full-stack apps from <span className="text-foreground font-medium">₹1,50,000</span> ·
            AI integration from <span className="text-foreground font-medium">₹75,000</span> ·
            GMB from <span className="text-foreground font-medium">₹15,000</span> ·
            Digital ID Cards from <span className="text-foreground font-medium">₹15,000</span>.
            {" "}Every project is fixed-price — no hourly billing, no surprise invoices.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 lg:gap-16 items-start">

          {/* Contact info */}
          <div className="lg:sticky lg:top-36 space-y-4 min-w-0">
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-5">Reach us</p>
            <a
              href="mailto:synhatech@gmail.com"
              className="flex items-start gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              <Mail size={15} className="shrink-0 mt-0.5 group-hover:text-accent transition-colors" aria-hidden="true" />
              <span className="break-all">synhatech@gmail.com</span>
            </a>
            <a
              href="https://wa.me/919884012345"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group"
            >
              <MessageCircle size={15} className="shrink-0 mt-0.5 group-hover:text-accent transition-colors" aria-hidden="true" />
              <span>WhatsApp<br />+91 98840 12345</span>
            </a>
            <p className="flex items-start gap-3 text-sm text-muted-foreground">
              <MapPin size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
              <span>Chennai,<br />Tamil Nadu — India</span>
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="min-w-0 space-y-8">

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs uppercase tracking-widest text-muted-foreground">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={e => field("name", e.target.value)}
                  placeholder="Your full name"
                  autoComplete="name"
                  aria-describedby={errors.name ? "err-name" : undefined}
                  aria-invalid={!!errors.name}
                  className={`w-full bg-transparent border-b-2 py-2.5 text-base outline-none placeholder:text-muted-foreground/55 transition-colors duration-200 focus:border-foreground ${
                    errors.name ? "border-red-400" : "border-separator"
                  }`}
                />
                {errors.name && <p id="err-name" role="alert" className="text-red-500 text-xs">{errors.name}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-xs uppercase tracking-widest text-muted-foreground">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={e => field("email", e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-describedby={errors.email ? "err-email" : undefined}
                  aria-invalid={!!errors.email}
                  className={`w-full bg-transparent border-b-2 py-2.5 text-base outline-none placeholder:text-muted-foreground/55 transition-colors duration-200 focus:border-foreground ${
                    errors.email ? "border-red-400" : "border-separator"
                  }`}
                />
                {errors.email && <p id="err-email" role="alert" className="text-red-500 text-xs">{errors.email}</p>}
              </div>
            </div>

            {/* Phone — optional */}
            <div className="space-y-1.5">
              <label htmlFor="contact-phone" className="block text-xs uppercase tracking-widest text-muted-foreground">
                Phone <span className="normal-case tracking-normal opacity-50">(optional)</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={form.phone}
                onChange={e => field("phone", e.target.value)}
                placeholder="+91 98765 43210"
                autoComplete="tel"
                className="w-full bg-transparent border-b-2 border-separator py-2.5 text-base outline-none placeholder:text-muted-foreground/55 transition-colors duration-200 focus:border-foreground"
              />
            </div>

            {/* Service selector */}
            <div className="space-y-3">
              <p id="service-group-label" className="text-xs uppercase tracking-widest text-muted-foreground">
                What do you need?
              </p>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="service-group-label">
                {serviceOptions.map(s => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => field("service", s)}
                    aria-pressed={form.service === s}
                    className={`px-4 py-3 text-sm border transition-all duration-200 ${
                      form.service === s
                        ? "border-foreground bg-foreground text-background"
                        : "border-separator text-foreground hover:border-foreground/40"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {errors.service && <p role="alert" className="text-red-500 text-xs">{errors.service}</p>}
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs uppercase tracking-widest text-muted-foreground">
                Message
              </label>
              <textarea
                id="contact-message"
                value={form.message}
                onChange={e => field("message", e.target.value)}
                placeholder="Tell us about your project — goals, timeline, references, anything that helps…"
                rows={5}
                aria-describedby={errors.message ? "err-message" : undefined}
                aria-invalid={!!errors.message}
                className={`w-full bg-transparent border-b-2 py-2.5 text-base outline-none placeholder:text-muted-foreground/55 resize-none transition-colors duration-200 leading-relaxed focus:border-foreground ${
                  errors.message ? "border-red-400" : "border-separator"
                }`}
              />
              {errors.message && <p id="err-message" role="alert" className="text-red-500 text-xs">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background text-xs font-medium tracking-widest uppercase transition-all duration-200 disabled:opacity-50 rounded-[3px]"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>Send enquiry <ArrowRight size={14} aria-hidden="true" className="group-hover:translate-x-1 transition-transform duration-200" /></>
              )}
            </button>

          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
