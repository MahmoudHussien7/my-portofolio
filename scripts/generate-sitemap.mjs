import { execFileSync } from "node:child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://mahmoudhussein-sigma.vercel.app"
).replace(/\/$/, "");

const STATIC_ROUTES = [
  {
    path: "/",
    changefreq: "weekly",
    priority: "1.0",
    sources: ["src/pages/index.tsx", "src/Components/Hero.tsx", "src/lib/seo.ts"],
  },
  {
    path: "/about",
    changefreq: "monthly",
    priority: "0.8",
    sources: [
      "src/pages/about.tsx",
      "src/Components/About.tsx",
      "src/Components/Features.tsx",
      "src/Components/Exp.tsx",
      "src/lib/seo.ts",
    ],
  },
  {
    path: "/projects",
    changefreq: "weekly",
    priority: "0.9",
    sources: [
      "src/pages/projects/index.tsx",
      "src/Components/ProjectsGrid.tsx",
      "src/data/projects.ts",
      "src/lib/seo.ts",
    ],
  },
  {
    path: "/contact",
    changefreq: "monthly",
    priority: "0.7",
    sources: [
      "src/pages/contact.tsx",
      "src/Components/Contact.tsx",
      "src/lib/seo.ts",
    ],
  },
];

const PROJECT_SOURCES = [
  "src/data/projects.ts",
  "src/pages/projects/[id].tsx",
  "src/lib/project-seo.ts",
];

function absoluteUrl(routePath) {
  if (routePath === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${routePath.startsWith("/") ? routePath : `/${routePath}`}`;
}

function getProjectIds() {
  const projectsFile = fs.readFileSync(
    path.join(root, "src/data/projects.ts"),
    "utf8"
  );
  return [...projectsFile.matchAll(/id:\s*"([^"]+)"/g)].map((match) => match[1]);
}

function latestCommitDate(paths) {
  try {
    const output = execFileSync(
      "git",
      ["log", "-1", "--format=%cs", "--", ...paths.map((file) => `:(literal)${file}`)],
      { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
    ).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(output) ? output : null;
  } catch {
    return null;
  }
}

function urlEntry({ loc, lastmod, changefreq, priority }) {
  const lastmodLine = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
  return `  <url>
    <loc>${loc}</loc>${lastmodLine}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

function generateSitemap() {
  const staticUrls = STATIC_ROUTES.map((route) =>
    urlEntry({
      loc: absoluteUrl(route.path),
      lastmod: latestCommitDate(route.sources),
      changefreq: route.changefreq,
      priority: route.priority,
    })
  ).join("\n");

  const projectLastmod = latestCommitDate(PROJECT_SOURCES);
  const projectUrls = getProjectIds()
    .map((id) =>
      urlEntry({
        loc: absoluteUrl(`/projects/${id}`),
        lastmod: projectLastmod,
        changefreq: "monthly",
        priority: "0.8",
      })
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticUrls}
${projectUrls}
</urlset>
`;
}

function generateRobots() {
  return `User-agent: *
Allow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;
}

const publicDir = path.join(root, "public");
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), generateSitemap(), "utf8");
fs.writeFileSync(path.join(publicDir, "robots.txt"), generateRobots(), "utf8");

console.log(`Generated sitemap.xml and robots.txt for ${SITE_URL}`);
