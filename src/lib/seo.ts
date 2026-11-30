export const SITE_NAME = "Mahmoud Hussein";
export const SITE_TITLE = "Mahmoud Hussein | Full-Stack Developer Portfolio";
export const SITE_DESCRIPTION =
  "Mahmoud Hussein is a Full-Stack Developer specializing in React, Next.js, Node.js, Express, and PostgreSQL. End-to-end web apps from UI to API.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mahmoudhussein-sigma.vercel.app";
export const SITE_LOCALE = "en_US";
export const AUTHOR = {
  name: "Mahmoud Hussein Abdulhaliem",
  email: "mahmoudhu37@gmail.com",
  jobTitle: "Full-Stack Developer",
  linkedIn: "https://www.linkedin.com/in/mahmoud-hussien-abdulhaliem/",
  github: "https://github.com/MahmoudHussien7",
};

export interface PageSEO {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  noindex?: boolean;
}

export const PAGE_SEO: Record<string, PageSEO> = {
  home: {
    title: "Mahmoud Hussein | Full-Stack Developer — React, Node & APIs",
    description:
      "Hire Mahmoud Hussein — Full-Stack Developer building with React, Next.js, Node.js, Express, PostgreSQL, and MongoDB. REST APIs, SEO, and scalable web architecture.",
    path: "/",
    keywords: [
      "Mahmoud Hussein",
      "Full-Stack Developer",
      "React Developer",
      "Node.js Developer",
      "Express Developer",
      "Next.js Developer",
      "Dubai Web Developer",
      "PostgreSQL",
      "MongoDB",
      "Portfolio",
    ],
    ogImage: "/mahmoud-profile.jpg",
  },
  about: {
    title: "About Mahmoud Hussein | Full-Stack Developer Skills & Experience",
    description:
      "About Mahmoud Hussein — Full-Stack Developer skilled in React, Next.js, Node.js, Express, PostgreSQL, MongoDB, REST APIs, SEO, and analytics-driven delivery.",
    path: "/about",
    keywords: [
      "About Mahmoud Hussein",
      "Full-Stack Developer Experience",
      "Node.js Express",
      "Web Developer Dubai",
    ],
    ogImage: "/mahmoud-profile.jpg",
  },
  projects: {
    title: "Projects by Mahmoud Hussein | Full-Stack Web Portfolio",
    description:
      "Explore projects by Mahmoud Hussein: Gi Properties, agency sites, e-commerce demos, and apps built with React, Next.js, Node.js, and modern APIs.",
    path: "/projects",
    keywords: [
      "Mahmoud Hussein Projects",
      "Full-Stack Portfolio",
      "Next.js Projects",
      "Node.js Projects",
      "Gi Properties",
      "Web Development Portfolio",
    ],
    ogImage: "/gi-properties.png",
  },
  contact: {
    title: "Contact Mahmoud Hussein | Hire a Full-Stack Developer",
    description:
      "Contact Mahmoud Hussein for full-stack development — React, Next.js, Node.js, Express, REST APIs, databases, SEO, and GA4 for your project.",
    path: "/contact",
    keywords: [
      "Contact Mahmoud Hussein",
      "Hire Full-Stack Developer",
      "Node.js Freelancer",
      "Web Developer Contact",
    ],
    ogImage: "/mahmoud-profile.jpg",
  },
};

export function absoluteUrl(path: string) {
  const base = SITE_URL.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function buildPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: AUTHOR.name,
    url: SITE_URL,
    email: AUTHOR.email,
    jobTitle: AUTHOR.jobTitle,
    image: absoluteUrl("/mahmoud-profile.jpg"),
    sameAs: [AUTHOR.linkedIn, AUTHOR.github],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "Full-Stack Development",
      "SEO",
      "Google Analytics",
      "Google Tag Manager",
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    author: {
      "@type": "Person",
      name: AUTHOR.name,
    },
    inLanguage: "en",
  };
}

export function buildWebPageSchema(seo: PageSEO) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: seo.title,
    description: seo.description,
    url: absoluteUrl(seo.path),
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    inLanguage: "en",
  };
}

export function buildCreativeWorkSchema(project: {
  title: string;
  description: string;
  details: string;
  image: string;
  Live_demo: string;
  id: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    abstract: project.details,
    image: absoluteUrl(project.image),
    url:
      project.Live_demo !== "none"
        ? project.Live_demo
        : absoluteUrl(`/projects/${project.id}`),
    author: {
      "@type": "Person",
      name: AUTHOR.name,
      url: SITE_URL,
    },
    creator: {
      "@type": "Person",
      name: AUTHOR.name,
    },
    inLanguage: "en",
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export const STATIC_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/projects", changefreq: "weekly", priority: "0.9" },
  { path: "/contact", changefreq: "monthly", priority: "0.7" },
];
