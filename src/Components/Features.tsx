"use client";

import type { MouseEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, Server, Database, Gauge } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/Components/ui/motion";

const abilities = [
  {
    index: "01",
    icon: Code2,
    title: "Product Interfaces",
    description:
      "Accessible, responsive React, Next.js, and TypeScript applications with clean component architecture and mobile-first UX.",
    tags: "React · Next.js · TypeScript · Tailwind CSS",
  },
  {
    index: "02",
    icon: Server,
    title: "Node & Express REST APIs",
    description:
      "Structured backend services with predictable API contracts, validation, authentication flows, and optimized JSON payloads.",
    tags: "Node.js · Express.js · REST APIs · Auth",
  },
  {
    index: "03",
    icon: Database,
    title: "SQL & NoSQL Databases",
    description:
      "PostgreSQL for structured relational data and complex queries, plus MongoDB and Mongoose when document schemas fit best.",
    tags: "PostgreSQL · SQL · MongoDB · Mongoose",
  },
  {
    index: "04",
    icon: Gauge,
    title: "Performance, SEO & Analytics",
    description:
      "SSR/SSG rendering, Core Web Vitals optimization, schema markup, GA4, and Google Tag Manager so launches rank and convert.",
    tags: "Core Web Vitals · Technical SEO · GA4 · GTM",
  },
];

function SpotlightCard({
  item,
}: {
  item: (typeof abilities)[number];
}) {
  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      className="group relative h-full overflow-hidden rounded-2xl border border-border bg-surface p-6 md:p-7 hover:border-primary/50 transition-colors"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), color-mix(in srgb, var(--primary) 13%, transparent), transparent 70%)",
        }}
      />
      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <item.icon size={20} />
          </span>
          <span className="font-mono text-xs font-semibold text-muted">
            {item.index}
          </span>
        </div>
        <h3 className="mt-5 text-xl md:text-2xl font-bold text-foreground">
          {item.title}
        </h3>
        <p className="mt-2.5 text-base text-muted leading-relaxed">
          {item.description}
        </p>
        <p className="mt-5 pt-4 border-t border-border font-mono text-xs font-medium text-primary">
          {item.tags}
        </p>
      </div>
    </article>
  );
}

const Features: React.FC = () => {
  return (
    <section className="section-container">
      <div className="flex items-end justify-between gap-6 border-b border-border pb-4 mb-8">
        <div>
          <p className="kicker">Capabilities</p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">
            What I bring to a product team
          </h2>
        </div>
        <Link
          href="/contact"
          className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
        >
          Work together <ArrowUpRight size={15} />
        </Link>
      </div>

      <StaggerContainer className="grid md:grid-cols-2 gap-5">
        {abilities.map((item) => (
          <StaggerItem key={item.index}>
            <SpotlightCard item={item} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
};

export default Features;
