export interface ArticleSchemaInput {
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  url: string;
  author: string;        // person name
  authorUrl?: string;    // person profile URL
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

// E-E-A-T: Person author schema > Organization author for editorial trust
export function generateArticleSchema(input: ArticleSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    image: input.image,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      "@type": "Person",
      name: input.author,
      url: input.authorUrl ?? "https://synha.tech/about",
    },
    publisher: {
      "@type": "Organization",
      name: "SYNHA Technologies",
      url: "https://synha.tech",
      logo: {
        "@type": "ImageObject",
        url: "https://synha.tech/favicon-192.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": input.url,
    },
  };
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// E-E-A-T: Organization schema — global identity signal
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://synha.tech/#organization",
    name: "SYNHA Technologies",
    url: "https://synha.tech",
    logo: {
      "@type": "ImageObject",
      url: "https://synha.tech/favicon-192.png",
      width: 192,
      height: 192,
    },
    description:
      "Independent digital agency based in Chennai, Tamil Nadu. Websites, WhatsApp automation, full-stack apps, and AI integrations — fixed price, shipped in weeks.",
    foundingDate: "2023",
    email: "synhatech@gmail.com",
    telephone: "+91-98840-12345",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: [
      "https://www.linkedin.com/company/synha-technologies",
      "https://www.instagram.com/synhatech",
    ],
    founder: {
      "@type": "Person",
      name: "Ram Rishikesh",
      jobTitle: "Founder",
      url: "https://synha.tech/about",
    },
  };
}

// E-E-A-T: LocalBusiness schema — NAP consistency for local search
export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://synha.tech/#localbusiness",
    name: "SYNHA Technologies",
    url: "https://synha.tech",
    telephone: "+91-98840-12345",
    email: "synhatech@gmail.com",
    image: "https://synha.tech/og-default.jpg",
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Bank Transfer, UPI",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 13.0827,
      longitude: 80.2707,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    areaServed: {
      "@type": "State",
      name: "Tamil Nadu",
    },
    serviceType: [
      "Website Development",
      "WhatsApp Automation",
      "Full-Stack Application Development",
      "AI Integration",
      "Google My Business Optimization",
      "Digital ID Cards",
    ],
    sameAs: [
      "https://www.linkedin.com/company/synha-technologies",
      "https://www.instagram.com/synhatech",
    ],
  };
}

// E-E-A-T: WebSite schema with sitelinks search
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://synha.tech/#website",
    name: "SYNHA Technologies",
    url: "https://synha.tech",
    publisher: {
      "@id": "https://synha.tech/#organization",
    },
    inLanguage: "en-IN",
  };
}

// Combine multiple schemas into one @graph block — avoids react-helmet-async
// dropping script tags; matches Google's preferred multi-schema pattern.
export function graphSchema(...schemas: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": schemas.map((s) => {
      // Strip @context from inner schemas — it belongs only on the root
      const { "@context": _ctx, ...rest } = s as Record<string, unknown>;
      return rest;
    }),
  };
}

/** Convert a year string like "2025" to ISO 8601 format */
export function formatSchemaDate(year: string): string {
  return `${year}-01-01`;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
