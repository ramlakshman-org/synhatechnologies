import { Link } from "react-router-dom";

// E-E-A-T: Social profiles establish off-site authority signals
const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/synha-technologies" },
  { label: "Instagram", href: "https://www.instagram.com/synhatech" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-separator mt-auto">

      {/* Philosophy strip */}
      <div className="container-wide py-16 md:py-24 border-b border-separator">
        <p
          className="font-display font-bold text-foreground leading-[1.05] tracking-[-0.03em] max-w-4xl"
          style={{ fontSize: "clamp(1.4rem, 3vw, 2.5rem)" }}
        >
          Craft, speed, and a stubborn preference for{" "}
          <span className="text-accent">shipping</span> over slideware.
        </p>
      </div>

      <div className="container-wide py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">

          <div className="space-y-3">
            <p className="text-label">Studio</p>
            <div className="text-sm text-foreground space-y-1">
              <p>Chennai, TN</p>
              <p>India</p>
            </div>
            {/* E-E-A-T: off-site authority links */}
            <div className="pt-2 space-y-1">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-label">Navigate</p>
            <div className="text-sm space-y-1">
              <Link to="/services" className="block text-foreground hover:text-accent transition-colors">Services</Link>
              <Link to="/work"     className="block text-foreground hover:text-accent transition-colors">Work</Link>
              <Link to="/blog"     className="block text-foreground hover:text-accent transition-colors">Blog</Link>
              <Link to="/about"    className="block text-foreground hover:text-accent transition-colors">About</Link>
              <Link to="/contact"  className="block text-foreground hover:text-accent transition-colors">Contact</Link>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-label">Contact</p>
            <div className="text-sm text-foreground space-y-1">
              <a href="mailto:synhatech@gmail.com" className="block hover:text-accent transition-colors">
                synhatech@gmail.com
              </a>
              <a href="https://wa.me/919884012345" target="_blank" rel="noopener noreferrer" className="block hover:text-accent transition-colors">
                +91 98840 12345
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-label">Legal</p>
            <div className="text-sm text-muted-foreground space-y-1">
              <p>© {currentYear} SYNHA Technologies</p>
              <p>All rights reserved</p>
              <Link to="/privacy" className="block hover:text-foreground transition-colors mt-2">
                Privacy Policy
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Marquee wordmark */}
      <div className="border-t border-separator overflow-hidden py-6 md:py-8 marquee-track">
        <div className="flex whitespace-nowrap animate-marquee" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="font-display text-4xl sm:text-6xl md:text-8xl lg:text-[10rem] font-bold text-foreground mx-8 sm:mx-12 select-none"
            >
              SYNHA<span className="text-accent">.</span>
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
