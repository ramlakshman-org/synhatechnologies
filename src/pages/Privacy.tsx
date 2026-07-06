import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/Layout";

const section = (title: string, children: React.ReactNode) => (
  <div className="border-b border-separator py-10">
    <h2 className="font-display font-semibold text-foreground text-lg tracking-[-0.02em] mb-4">{title}</h2>
    <div className="text-muted-foreground leading-relaxed space-y-3 max-w-2xl text-base">
      {children}
    </div>
  </div>
);

const Privacy = () => (
  <Layout>
    <Helmet>
      <title>Privacy Policy — SYNHA Technologies</title>
      <meta name="description" content="How SYNHA Technologies collects, uses, and protects your personal data." />
      <meta name="robots" content="noindex" />
      <link rel="canonical" href="https://synha.tech/privacy" />
    </Helmet>

    <section className="container-wide pt-20 md:pt-28 pb-6">
      <h1
        className="font-display font-bold text-foreground leading-[0.95] tracking-[-0.04em] mb-4"
        style={{ fontSize: "clamp(2rem, 6vw, 4.5rem)" }}
      >
        Privacy Policy
      </h1>
      <p className="font-mono text-xs text-muted-foreground/60">
        Last updated: 1 July 2026 · Effective: 1 July 2026
      </p>
    </section>

    <section className="container-wide pb-20 md:pb-28">
      <div className="border-t border-separator">

        {section("Who we are", (
          <>
            <p>
              SYNHA Technologies is an independent digital agency based in Chennai, Tamil Nadu, India.
              We build websites, WhatsApp automations, full-stack applications, and AI integrations
              for businesses across Tamil Nadu and India.
            </p>
            <p>
              Contact: <a href="mailto:synhatech@gmail.com" className="text-foreground underline underline-offset-2">synhatech@gmail.com</a>
              {" "}· WhatsApp: +91 98840 12345
            </p>
          </>
        ))}

        {section("What data we collect", (
          <>
            <p>We collect personal data only when you voluntarily provide it to us:</p>
            <ul className="space-y-1.5 list-none pl-0">
              {[
                "Name and email address when you submit our contact form",
                "Phone number, if you choose to provide it",
                "Your message and service requirements from the contact form",
                "IP address and browser information collected automatically by our hosting provider for security purposes",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-accent shrink-0 mt-1 text-xs">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>We do not collect payment card details. We do not run advertising trackers on this site.</p>
          </>
        ))}

        {section("How we use your data", (
          <>
            <p>We use the data you submit solely to:</p>
            <ul className="space-y-1.5 list-none pl-0">
              {[
                "Respond to your enquiry about a project or service",
                "Prepare a proposal and communicate about your project if we engage",
                "Send you project-related updates during an active engagement",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-accent shrink-0 mt-1 text-xs">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>We do not sell your data. We do not share it with third parties except service providers
            strictly necessary to operate this website (hosting infrastructure).</p>
          </>
        ))}

        {section("Cookies and analytics", (
          <>
            <p>
              This website uses Google Analytics 4 to understand how visitors use the site
              (pages visited, time on site, general location by country). This data is
              anonymised and aggregated — we cannot identify individual visitors from it.
            </p>
            <p>
              We do not use advertising cookies, retargeting pixels, or third-party tracking
              beyond Google Analytics. You can opt out of Google Analytics using the{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline underline-offset-2"
              >
                Google Analytics Opt-out Browser Add-on
              </a>.
            </p>
          </>
        ))}

        {section("How long we keep your data", (
          <p>
            Contact form submissions are retained for up to 24 months to support ongoing
            project communication. If you request deletion earlier, we will remove your
            data within 7 business days. Active project data (contracts, deliverables)
            is retained for 3 years from project completion for legal and audit purposes.
          </p>
        ))}

        {section("Your rights (DPDP Act 2023)", (
          <>
            <p>Under India's Digital Personal Data Protection Act 2023, you have the right to:</p>
            <ul className="space-y-1.5 list-none pl-0">
              {[
                "Access the personal data we hold about you",
                "Correct inaccurate personal data",
                "Erase your personal data (subject to legal retention requirements)",
                "Withdraw consent for data processing",
                "Nominate another person to exercise these rights on your behalf",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-accent shrink-0 mt-1 text-xs">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p>
              To exercise any of these rights, email us at{" "}
              <a href="mailto:synhatech@gmail.com" className="text-foreground underline underline-offset-2">
                synhatech@gmail.com
              </a>{" "}
              with the subject line "Data Request". We will respond within 7 business days.
            </p>
          </>
        ))}

        {section("Security", (
          <p>
            This website is served over HTTPS. Contact form data is transmitted over
            encrypted connections. We do not store raw form submissions in a public database.
            If you believe your data has been mishandled, contact us immediately at
            synhatech@gmail.com.
          </p>
        ))}

        {section("Changes to this policy", (
          <p>
            We may update this Privacy Policy when our data practices change. Material
            changes will be noted with an updated "Last updated" date at the top of this page.
            Continued use of the website after changes constitutes acceptance of the updated policy.
          </p>
        ))}

        {section("Contact", (
          <p>
            Questions about this policy: <a href="mailto:synhatech@gmail.com" className="text-foreground underline underline-offset-2">synhatech@gmail.com</a>
            {" "}· SYNHA Technologies, Chennai, Tamil Nadu, India.
          </p>
        ))}

      </div>
    </section>
  </Layout>
);

export default Privacy;
