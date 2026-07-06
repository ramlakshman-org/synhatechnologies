/**
 * Dynamic Sitemap Generator
 * Generates sitemap.xml with current timestamp and project pages
 */

import { writeFileSync, readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DOMAIN = "https://synha.tech";

// Read projects data
const projectsPath = resolve(__dirname, "../src/data/projects.ts");
const projectsContent = readFileSync(projectsPath, "utf-8");

// Extract project IDs from the file
const projectIdMatches = projectsContent.matchAll(/id:\s*"([^"]+)"/g);
const projectIds = Array.from(projectIdMatches).map(match => match[1]);

// Read blog posts data
const postsPath = resolve(__dirname, "../src/data/posts.ts");
const postsContent = readFileSync(postsPath, "utf-8");

// Extract post slugs from the file
const postSlugMatches = postsContent.matchAll(/slug:\s*"([^"]+)"/g);
const postSlugs = Array.from(postSlugMatches).map(match => match[1]);

interface SitemapUrl {
  loc: string;
  lastmod: string;
  changefreq: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
}

const getCurrentDate = (): string => {
  return new Date().toISOString().split("T")[0];
};

const staticPages: SitemapUrl[] = [
  {
    loc: `${DOMAIN}/`,
    lastmod: getCurrentDate(),
    changefreq: "weekly",
    priority: 1.0,
  },
  {
    loc: `${DOMAIN}/services`,
    lastmod: getCurrentDate(),
    changefreq: "monthly",
    priority: 0.9,
  },
  {
    loc: `${DOMAIN}/work`,
    lastmod: getCurrentDate(),
    changefreq: "monthly",
    priority: 0.9,
  },
  {
    loc: `${DOMAIN}/about`,
    lastmod: getCurrentDate(),
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    loc: `${DOMAIN}/contact`,
    lastmod: getCurrentDate(),
    changefreq: "monthly",
    priority: 0.8,
  },
  {
    loc: `${DOMAIN}/blog`,
    lastmod: getCurrentDate(),
    changefreq: "weekly",
    priority: 0.8,
  },
  {
    loc: `${DOMAIN}/privacy`,
    lastmod: getCurrentDate(),
    changefreq: "yearly",
    priority: 0.3,
  },
];

const generateProjectUrls = (): SitemapUrl[] => {
  return projectIds.map((id) => ({
    loc: `${DOMAIN}/work/${id}`,
    lastmod: getCurrentDate(),
    changefreq: "monthly" as const,
    priority: 0.7,
  }));
};

const generateArticleUrls = (): SitemapUrl[] => {
  return postSlugs.map((slug) => ({
    loc: `${DOMAIN}/blog/${slug}`,
    lastmod: getCurrentDate(),
    changefreq: "monthly" as const,
    priority: 0.6,
  }));
};

const generateSitemap = (): string => {
  const allUrls = [...staticPages, ...generateProjectUrls(), ...generateArticleUrls()];

  const urlElements = allUrls
    .map(
      (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlElements}
</urlset>`;
};

// Generate and save sitemap
const sitemap = generateSitemap();
const outputPath = resolve(__dirname, "../public/sitemap.xml");

try {
  writeFileSync(outputPath, sitemap, "utf-8");
  console.log("✓ Sitemap generated successfully at:", outputPath);
  console.log(`✓ Total URLs: ${staticPages.length + projectIds.length + postSlugs.length}`);
} catch (error) {
  console.error("✗ Error generating sitemap:", error);
  process.exit(1);
}
