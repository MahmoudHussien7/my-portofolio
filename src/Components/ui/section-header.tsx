"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  variant?: "default" | "light";
  headingLevel?: "h1" | "h2";
}

export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  variant = "default",
  headingLevel = "h2",
}: SectionHeaderProps) {
  const Heading = headingLevel === "h1" ? "h1" : "h2";
  const isLight = variant === "light";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      className={cn(
        "mb-10 border-b border-border pb-5",
        align === "center" && "text-center",
        isLight && "border-white/15"
      )}
    >
      {label && (
        <p className={cn("kicker mb-2", isLight && "text-white/80")}>{label}</p>
      )}
      <Heading
        className={cn(
          "text-3xl md:text-4xl font-bold tracking-tight",
          headingLevel === "h1" && "font-sans",
          isLight ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-3 max-w-2xl text-base md:text-lg leading-relaxed",
            isLight ? "text-white/80" : "text-muted",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
