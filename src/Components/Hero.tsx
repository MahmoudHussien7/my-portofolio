"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Copy, MapPin } from "lucide-react";
import { FadeIn } from "@/Components/ui/motion";
import { Button } from "@/Components/ui/button";

const EMAIL = "mahmoudhu37@gmail.com";

const stats = [
  { value: "40%", label: "Faster Core Web Vitals (LCP/INP) at Gi Properties" },
  { value: "13 Markets", label: "Localized in production at DiDi Global" },
  { value: "End-to-End", label: "React & Next.js · Node & Express · SQL & NoSQL" },
];

const stackPills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
];

const Hero: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="section-container pt-10 md:pt-16 pb-12">
      <FadeIn>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Image
                src="/mahmoud-avatar.jpg"
                alt="Mahmoud Hussein"
                width={88}
                height={88}
                priority
                className="h-18 w-18 md:h-20 md:w-20 rounded-full object-cover ring-2 ring-border shadow-sm"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full bg-primary ring-2 ring-background"
              />
            </div>
            <div>
              <p className="text-base font-semibold text-foreground">
                Full-Stack Software Engineer
              </p>
              <p className="mt-0.5 text-sm font-medium text-muted flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="text-primary font-semibold">Now</span>
                <span>·</span>
                <span>Gi Properties, Dubai</span>
                <span className="hidden sm:inline">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin size={13} className="text-secondary" /> Cairo, Egypt
                </span>
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Available for full-stack roles & projects
          </span>
        </div>

        <h1 className="mt-9 text-5xl sm:text-7xl md:text-[5.25rem] leading-[1.02] text-foreground">
          Mahmoud <span className="italic text-primary">Hussein</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg md:text-xl leading-[1.7] text-muted">
          Software engineer working across{" "}
          <strong className="font-semibold text-foreground">
            front-end interfaces, RESTful APIs, and databases
          </strong>
          . I build fast, search-ready web platforms with{" "}
          <strong className="font-semibold text-foreground">
            React, Next.js, and TypeScript
          </strong>{" "}
          paired with{" "}
          <strong className="font-semibold text-foreground">
            Node.js, Express, PostgreSQL, and MongoDB
          </strong>
          .
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {stackPills.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-border bg-surface px-3 py-1 text-xs font-mono font-medium text-foreground hover:border-primary/60 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href="/projects" size="md">
            Selected Work <ArrowRight size={17} />
          </Button>
          <Button href="/contact" variant="outline" size="md">
            Start a Project <ArrowUpRight size={17} />
          </Button>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs md:text-sm font-mono font-medium text-foreground hover:border-secondary hover:text-secondary transition-colors"
          >
            {copied ? (
              <>
                <Check size={15} className="text-primary" />
                <span>Copied email!</span>
              </>
            ) : (
              <>
                <Copy size={15} className="text-muted" />
                <span>{EMAIL}</span>
              </>
            )}
          </button>
        </div>
      </FadeIn>

      <dl className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-border pt-8">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-border bg-surface p-5 hover:border-primary/40 transition-colors"
          >
            <dt className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              {item.value}
            </dt>
            <dd className="mt-1.5 text-sm leading-relaxed text-muted">
              {item.label}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Hero;
