"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Play,
  Coffee,
  Rocket,
  Sparkles,
} from "lucide-react";
import { FadeIn } from "@/Components/ui/motion";

const highlights = [
  "One engineer across UI, REST APIs, and databases — fewer handoffs",
  "Obsessed with real-world speed, SEO visibility, and clean UX",
  "Comfortable with both SQL (PostgreSQL) and NoSQL (MongoDB + Mongoose)",
  "Builds internal tools so non-technical teams can publish on their own",
];

interface EndpointDemo {
  id: string;
  method: "GET" | "POST";
  path: string;
  db: "PostgreSQL" | "MongoDB";
  latency: string;
  buildPayload: (stats: { deploys: number; coffees: number; treats: number }) => Record<
    string,
    unknown
  >;
}

const ENDPOINTS: EndpointDemo[] = [
  {
    id: "stack",
    method: "GET",
    path: "/api/mahmoud/stack",
    db: "PostgreSQL",
    latency: "14ms",
    buildPayload: () => ({
      engineer: "Mahmoud Hussein",
      frontend: ["React", "Next.js (SSR/SSG)", "TypeScript"],
      backend: ["Node.js", "Express.js", "REST APIs"],
      databases: ["PostgreSQL", "MongoDB + Mongoose"],
      readyToShip: true,
    }),
  },
  {
    id: "ship",
    method: "POST",
    path: "/api/gi-properties/ship",
    db: "PostgreSQL",
    latency: "21ms",
    buildPayload: ({ deploys }) => ({
      status: "200 DEPLOYED",
      releaseNumber: deploys,
      coreWebVitals: "+40% faster (LCP / INP)",
      architecture: "Legacy EJS → Next.js + Express API",
    }),
  },
  {
    id: "db",
    method: "GET",
    path: "/api/data/layer",
    db: "MongoDB",
    latency: "16ms",
    buildPayload: () => ({
      sql: "PostgreSQL — relational schemas & listings",
      nosql: "MongoDB + Mongoose — flexible document models",
      contracts: "Typed JSON REST payloads & clean auth flows",
    }),
  },
  {
    id: "cat",
    method: "POST",
    path: "/api/void-cat/treat",
    db: "MongoDB",
    latency: "9ms",
    buildPayload: ({ coffees, treats }) => ({
      catMood: "eyes wide, purring loudly 🐈‍⬛",
      eyeColor: "yellow-orange (#fbbf24)",
      treatsGiven: treats,
      developerCoffeeLevel: `${coffees} espressos`,
    }),
  },
];

const About: React.FC<{ headingLevel?: "h1" | "h2" }> = ({
  headingLevel = "h2",
}) => {
  const Heading = headingLevel === "h1" ? "h1" : "h2";
  const [activeId, setActiveId] = useState<string>("stack");
  const [stepIndex, setStepIndex] = useState<number>(2);
  const [deploys, setDeploys] = useState<number>(42);
  const [coffees, setCoffees] = useState<number>(3);
  const [treats, setTreats] = useState<number>(7);

  const current =
    ENDPOINTS.find((item) => item.id === activeId) || ENDPOINTS[0];

  const triggerEndpoint = (ep: EndpointDemo) => {
    setActiveId(ep.id);
    if (ep.id === "ship") setDeploys((d) => d + 1);
    if (ep.id === "cat") setTreats((t) => t + 1);

    setStepIndex(0);
    setTimeout(() => setStepIndex(1), 140);
    setTimeout(() => setStepIndex(2), 300);
  };

  const payload = current.buildPayload({ deploys, coffees, treats });

  return (
    <section className="section-container">
      <div className="flex items-end justify-between gap-6 border-b border-border pb-4 mb-10">
        <div>
          <p className="kicker">About Me</p>
          <Heading
            className={
              headingLevel === "h1"
                ? "mt-2 text-3xl md:text-4xl font-bold font-sans tracking-tight text-foreground"
                : "mt-2 text-3xl md:text-4xl font-bold text-foreground"
            }
          >
            From database schema to the interface people touch.
          </Heading>
        </div>
        <Link
          href="/about"
          className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
        >
          Full story <ArrowUpRight size={15} />
        </Link>
      </div>

      <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-12 items-start">
        <FadeIn>
          <div className="space-y-4 text-base md:text-[17px] text-muted leading-[1.75]">
            <p>
              I started on the front end obsessing over speed, clean component
              systems, and how real users experience a product — then expanded
              across the back end so I could own features end to end without
              handoff bottlenecks.
            </p>
            <p>
              At{" "}
              <strong className="font-semibold text-foreground">
                Gi Properties
              </strong>
              , I work across the full stack: shipping{" "}
              <strong className="font-semibold text-foreground">
                Next.js and TypeScript
              </strong>{" "}
              interfaces alongside{" "}
              <strong className="font-semibold text-foreground">
                Node.js, Express, and PostgreSQL
              </strong>{" "}
              REST APIs, plus building with{" "}
              <strong className="font-semibold text-foreground">
                MongoDB and Mongoose
              </strong>{" "}
              for document-driven apps.
            </p>
          </div>

          <ul className="mt-7 space-y-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm md:text-base text-foreground font-medium"
              >
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0 text-primary"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </FadeIn>

        {/* Interactive Full-Stack Sandbox Widget (No photo — fun & interactive!) */}
        <FadeIn delay={0.1}>
          <div className="rounded-2xl border border-border bg-surface overflow-hidden shadow-sm">
            {/* Top window bar */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-surface-elevated">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/90" />
                <span className="ml-2 font-mono text-xs font-semibold text-foreground">
                  mahmoud-api.playground
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                200 OK · {current.latency}
              </span>
            </div>

            {/* Clickable route buttons */}
            <div className="p-4 border-b border-border bg-background/50">
              <p className="text-xs font-medium text-muted mb-2.5 flex items-center justify-between">
                <span>Click an endpoint to fire a live full-stack request:</span>
                <Sparkles size={13} className="text-secondary" />
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ENDPOINTS.map((ep) => {
                  const isActive = ep.id === current.id;
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() => triggerEndpoint(ep)}
                      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left font-mono text-xs transition-all ${
                        isActive
                          ? "border-primary bg-primary/10 text-foreground font-semibold"
                          : "border-border bg-surface text-muted hover:text-foreground hover:border-primary/40"
                      }`}
                    >
                      <span className="truncate">
                        <span
                          className={
                            ep.method === "POST"
                              ? "text-secondary font-bold mr-1.5"
                              : "text-primary font-bold mr-1.5"
                          }
                        >
                          {ep.method}
                        </span>
                        {ep.path.replace("/api", "")}
                      </span>
                      <Play size={11} className="shrink-0 text-primary" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Client -> Express -> DB trace */}
            <div className="px-4 py-3 border-b border-border flex items-center justify-between gap-2 text-xs font-mono bg-surface">
              {[
                { label: "React UI", idx: 0 },
                { label: "Express API", idx: 1 },
                { label: current.db, idx: 2 },
              ].map((node, idx) => (
                <div key={node.label} className="flex items-center gap-2 flex-1">
                  <span
                    className={`w-full text-center rounded-lg border px-2 py-1.5 transition-colors ${
                      stepIndex >= node.idx
                        ? "border-primary/60 bg-primary/10 text-foreground font-semibold"
                        : "border-border bg-background text-muted"
                    }`}
                  >
                    {node.label}
                  </span>
                  {idx < 2 && (
                    <span className="text-primary font-bold shrink-0">→</span>
                  )}
                </div>
              ))}
            </div>

            {/* JSON response viewer */}
            <div className="p-4 bg-background font-mono text-xs leading-relaxed overflow-x-auto min-h-[168px]">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={`${current.id}-${deploys}-${coffees}-${treats}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="text-foreground whitespace-pre-wrap break-words"
                >
                  {JSON.stringify(payload, null, 2)}
                </motion.pre>
              </AnimatePresence>
            </div>

            {/* Interactive playful arcade bar */}
            <div className="px-4 py-3 border-t border-border bg-surface-elevated flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-3 font-mono text-muted">
                <span>
                  🚀 <strong className="text-foreground">{deploys}</strong> ships
                </span>
                <span>
                  ☕ <strong className="text-foreground">{coffees}</strong> cups
                </span>
                <span>
                  🐾 <strong className="text-foreground">{treats}</strong> treats
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCoffees((c) => c + 1)}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 font-medium text-foreground hover:border-secondary hover:text-secondary transition-colors"
                >
                  <Coffee size={13} /> +1 Coffee
                </button>
                <button
                  type="button"
                  onClick={() => triggerEndpoint(ENDPOINTS[1])}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface px-2.5 py-1 font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <Rocket size={13} /> Deploy
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;
