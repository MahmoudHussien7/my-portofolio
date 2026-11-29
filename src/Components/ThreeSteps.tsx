"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/Components/ui/section-header";
import { FadeIn } from "@/Components/ui/motion";

interface StepProps {
  number: string;
  title: string;
  description: string;
  index: number;
}

const Step: React.FC<StepProps> = ({ number, title, description, index }) => {
  return (
    <FadeIn delay={index * 0.15} direction="up">
      <motion.div
        whileHover={{ y: -4 }}
        className="flex flex-col h-full rounded-2xl border border-border bg-surface p-6"
      >
        <span className="font-mono text-xs text-primary mb-6">{number}</span>
        <h3 className="text-2xl text-foreground mb-3">{title}</h3>
        <p className="text-muted leading-relaxed">{description}</p>
      </motion.div>
    </FadeIn>
  );
};

const ThreeStepsSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Design",
      description:
        "Starting with consultation, wireframes, and high-fidelity mockups to visualize the product before a single line of code is written.",
    },
    {
      number: "02",
      title: "Development",
      description:
        "Building end-to-end — React and Next.js on the client, Node.js and Express APIs on the server, with PostgreSQL or MongoDB where the data lives.",
    },
    {
      number: "03",
      title: "Deployment",
      description:
        "Thorough testing, performance audits, and seamless launches — followed by monitoring and maintenance to keep everything running smoothly.",
    },
  ];

  return (
    <section className="section-container">
      <SectionHeader
        label="How I work"
        title="Brief, build, ship."
        description="I design the interface and the API together, then launch something the team can keep measuring."
        align="left"
      />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Step key={step.number} {...step} index={index} />
          ))}
        </div>
    </section>
  );
};

export default ThreeStepsSection;
