"use client";

const items = [
  "React & Next.js",
  "Node.js & Express",
  "RESTful APIs",
  "PostgreSQL & SQL",
  "MongoDB & Mongoose",
  "TypeScript Strict",
  "+40% Core Web Vitals",
  "13 Global Markets",
  "Technical SEO & Schema",
  "GA4 & Tag Manager",
];

export default function TechTicker() {
  const loop = [...items, ...items];

  return (
    <div
      aria-label="Core technologies and highlights"
      className="border-y border-border bg-surface/70 py-3.5 overflow-hidden select-none"
    >
      <div className="animate-marquee flex items-center gap-8">
        {loop.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-3 text-xs md:text-sm font-mono font-medium text-muted whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            <span className="text-foreground">{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
