"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Code2,
  Zap,
  Globe2,
  ShieldCheck,
} from "lucide-react";
import { FadeIn } from "@/Components/ui/motion";

interface JourneyStop {
  step: string;
  period: string;
  isCurrent?: boolean;
  city: string;
  company: string;
  role: string;
  headline: string;
  humanStory: string;
  techStory: string;
  impactBadge: string;
  icon: typeof Zap;
}

const JOURNEY: JourneyStop[] = [
  {
    step: "Chapter 01",
    period: "Sep 2024 – Feb 2025",
    city: "Remote · UK",
    company: "OVZA LTD",
    role: "Web Developer",
    headline: "Learning to make websites fast, reliable, and stress-free.",
    humanStory:
      "Built clean, mobile-friendly websites for international businesses, connected outside tools so pages did more for visitors, and cut live website errors by 30% through careful testing.",
    techStory:
      "Shipped responsive HTML5, CSS3, and JavaScript front ends, integrated REST/JSON third-party APIs, applied technical SEO markup, and reduced production bug rates by 30% via Git reviews.",
    impactBadge: "30% fewer live errors",
    icon: ShieldCheck,
  },
  {
    step: "Chapter 02",
    period: "May 2025 – Sep 2025",
    city: "Cairo · On-site",
    company: "DiDi Global",
    role: "Front-End Developer",
    headline: "Helping a global mobility app speak 13 languages smoothly.",
    humanStory:
      "Worked on screens used across 13 different countries — making sure every language looked natural on any phone or laptop, and setting up smart tracking so the team knew what users loved.",
    techStory:
      "Built Next.js + TypeScript interfaces, integrated React Intl & i18next across 13 locales, led a Tailwind CSS v4 compatibility pass, and configured Google Tag Manager events.",
    impactBadge: "13 countries supported",
    icon: Globe2,
  },
  {
    step: "Chapter 03",
    period: "Oct 2025 – Present",
    isCurrent: true,
    city: "Cairo · Hybrid",
    company: "Gi Properties",
    role: "Full-Stack Developer",
    headline: "Owning the whole engine — from database to property screen.",
    humanStory:
      "Upgraded a major Dubai real-estate platform so pages load 40% faster, built the behind-the-scenes server & database tools for property listings, and created a dashboard so the content team can publish in minutes on their own.",
    techStory:
      "Built Node.js + Express REST APIs backed by PostgreSQL, migrated legacy EJS to Next.js + TypeScript (SSR/SSG) for +40% Core Web Vitals, and shipped a custom internal CMS with GA4/GTM & schema SEO.",
    impactBadge: "40% faster + Full-Stack",
    icon: Zap,
  },
];

export default function ExperienceJourney() {
  const [mode, setMode] = useState<"human" | "tech">("human");
  const [activeStop, setActiveStop] = useState<number>(2);

  return (
    <section className="section-container">
      {/* Header + Plain English / Tech Mode Switch */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-5 mb-10">
        <div>
          <p className="kicker">The Journey So Far</p>
          <h2 className="mt-2 text-balance text-3xl md:text-4xl font-bold text-foreground">
            3 companies from 3&nbsp;countries, one clear mission.
          </h2>
          <p className="mt-2.5 max-w-xl text-base text-muted leading-relaxed">
            A quick look at where I&apos;ve worked and what changed for the
            people using the product — no heavy resume wall required.
          </p>
        </div>

        {/* Fun Human vs Tech reader toggle */}
        <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
          <span className="text-[11px] font-mono uppercase tracking-wider text-muted">
            Reading style
          </span>
          <div
            role="group"
            aria-label="Choose experience reading style"
            className="inline-flex items-center rounded-xl border border-border bg-surface p-1"
          >
            <button
              type="button"
              onClick={() => setMode("human")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === "human"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <Sparkles size={13} />
              Plain English
            </button>
            <button
              type="button"
              onClick={() => setMode("tech")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                mode === "tech"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <Code2 size={13} />
              Dev Mode
            </button>
          </div>
        </div>
      </div>

      {/* Career path strip */}
      <FadeIn>
        <div className="mb-8 rounded-2xl border border-border bg-surface px-4 py-3.5 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-medium">
            {JOURNEY.map((stop, idx) => {
              const isSelected = activeStop === idx;
              return (
                <div key={stop.company} className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveStop(idx)}
                    className={`inline-flex items-center gap-2 rounded-xl px-3 py-1.5 transition-all ${
                      isSelected
                        ? "bg-primary/15 text-primary border border-primary/40 font-semibold"
                        : "text-muted hover:text-foreground border border-transparent"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        stop.isCurrent ? "bg-primary animate-pulse" : "bg-secondary"
                      }`}
                    />
                    <span>{stop.city}</span>
                  </button>
                  {idx < JOURNEY.length - 1 && (
                    <ArrowRight
                      size={14}
                      className="text-muted/70 shrink-0 hidden sm:inline"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <span className="font-mono text-xs text-muted">
            2024 → Present
          </span>
        </div>
      </FadeIn>

      {/* 3 Easy-to-Scan Story Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {JOURNEY.map((stop, idx) => {
          const Icon = stop.icon;
          const isHighlighted = activeStop === idx;

          return (
            <FadeIn key={stop.company} delay={idx * 0.08}>
              <motion.article
                whileHover={{ y: -4 }}
                onMouseEnter={() => setActiveStop(idx)}
                onClick={() => setActiveStop(idx)}
                className={`group relative flex flex-col justify-between h-full rounded-2xl border p-6 transition-all cursor-pointer ${
                  isHighlighted
                    ? "border-primary/60 bg-surface shadow-sm"
                    : "border-border bg-surface/70 hover:border-primary/40"
                }`}
              >
                <div>
                  {/* Top meta row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                      {stop.step}
                    </span>
                    {stop.isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 border border-primary/30 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                        Now
                      </span>
                    ) : (
                      <span className="font-mono text-xs text-muted">
                        {stop.period}
                      </span>
                    )}
                  </div>

                  {/* Role & Company */}
                  <div className="mt-4">
                    <h3 className="text-xl font-bold text-foreground">
                      {stop.company}
                    </h3>
                    <p className="text-sm font-medium text-muted mt-0.5">
                      {stop.role} · <span className="text-foreground/90">{stop.city}</span>
                    </p>
                  </div>

                  {/* Human-friendly headline */}
                  <p className="mt-4 text-base font-semibold text-foreground leading-snug">
                    “{stop.headline}”
                  </p>

                  {/* Animated Plain English vs Dev Mode story */}
                  <div className="mt-3 min-h-[96px]">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={mode}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="text-sm md:text-[15px] text-muted leading-relaxed"
                      >
                        {mode === "human" ? stop.humanStory : stop.techStory}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Bottom Impact Pill */}
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-foreground">
                    <Icon size={14} className="text-secondary shrink-0" />
                    {stop.impactBadge}
                  </span>
                  {stop.isCurrent && (
                    <span className="font-mono text-[11px] text-muted">
                      {stop.period}
                    </span>
                  )}
                </div>
              </motion.article>
            </FadeIn>
          );
        })}
      </div>

      {/* Link to the full detailed Experience component on /about */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-sm text-muted">
          Want the full bullet-by-bullet technical breakdown?
        </p>
        <Link
          href="/about#experience"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          View full experience timeline <ArrowUpRight size={15} />
        </Link>
      </div>
    </section>
  );
}
