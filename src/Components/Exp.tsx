"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Badge } from "@/Components/ui/badge";
import { CalendarDays, MapPin, Building2, Briefcase } from "lucide-react";
import { SectionHeader } from "@/Components/ui/section-header";
import { FadeIn } from "@/Components/ui/motion";
import { motion } from "framer-motion";

const experienceData = [
  {
    title: "Full-Stack Developer",
    company: "Gi Properties",
    location: "Cairo, Egypt (Hybrid)",
    period: "Oct 2025 - Present",
    type: "Full-time",
    achievements: [
      "Built and maintained Node.js and Express REST APIs on PostgreSQL that serve search and detail for 3,123 off-plan projects and 85 live sale listings on giproperties.ae.",
      "Defined API contracts for buy, rent, off-plan, and community search and shipped them from the PostgreSQL schema to the Next.js UI — one payload shape across 304 community pages.",
      "Led the migration from legacy EJS to Next.js and TypeScript (SSR/SSG), improving Core Web Vitals (LCP/INP) by 40%.",
      "Built an internal CMS so SEO and content teams publish without an engineering deploy; they now update 129 market articles on their own.",
      "Set reusable UI patterns for listing, community, and marketing templates shared by 646 developer profiles, enforced with TypeScript strict mode, ESLint, and code review.",
      "Rebuilt the Webpack pipeline and added Service Worker caching so repeat visits across 7,900+ public URLs reuse cached assets instead of a full download.",
      "Added semantic HTML and schema markup on listing, community, and project templates, and instrumented GA4, GTM, Lighthouse, and real-user monitoring so the team can see which templates are slow or missing from search.",
    ],
  },
  {
    title: "Front-End Developer",
    company: "DiDi Global",
    location: "Cairo, Egypt (On-site)",
    period: "May 2025 - Sep 2025",
    type: "Full-time",
    achievements: [
      "Built responsive Next.js and TypeScript interfaces for a global mobility product and released them in 13 country markets.",
      "Integrated React Intl and i18next for those 13 countries, so a locale change ships with the release instead of as a separate hotfix.",
      "Completed a Tailwind CSS v4 compatibility pass on the shared components and configured GTM tags and triggers, giving all 13 markets one stylesheet and one analytics setup.",
    ],
  },
  {
    title: "Web Developer",
    company: "OVZA LTD",
    location: "Remote, UK",
    period: "Sep 2024 - Feb 2025",
    type: "Contract",
    achievements: [
      "Built responsive, accessible HTML, CSS, and JavaScript pages for OVZA’s company-formation site and connected third-party REST/JSON APIs, with technical SEO and lighter assets so service and contact flows stay usable on mobile for international clients.",
      "Reduced production error rates by 30% over six months through Git code reviews, systematic debugging, and structured UI component testing.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section-container">
      <SectionHeader
        label="Career"
        title="Professional Experience"
        description="My journey building modern full-stack applications — from React UIs to Node APIs and databases."
      />

      <div className="space-y-4">
          {experienceData.map((job, index) => (
            <FadeIn key={job.company} delay={index * 0.1} direction="up">
              <div className="relative">
                <Card className="border border-border bg-surface">
                  <CardHeader className="pb-4">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <Briefcase className="h-5 w-5 text-primary" />
                          <CardTitle className="text-2xl font-bold text-foreground">
                            {job.title}
                          </CardTitle>
                        </div>
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-secondary" />
                          <p className="text-xl font-semibold text-foreground/90">
                            {job.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-3">
                        <Badge className="w-fit bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                          {job.type}
                        </Badge>
                        <div className="flex flex-col sm:flex-row gap-3 text-sm text-muted">
                          <div className="flex items-center gap-2">
                            <CalendarDays className="h-4 w-4 text-accent" />
                            <span className="font-medium">{job.period}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-accent" />
                            <span className="font-medium">{job.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-secondary mb-4">
                      Key Achievements
                    </h4>
                    <ul className="space-y-3">
                      {job.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0 bg-gradient-to-r from-primary to-secondary" />
                          <p className="text-muted leading-relaxed">
                            {achievement}
                          </p>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </FadeIn>
          ))}
      </div>
    </section>
  );
}
