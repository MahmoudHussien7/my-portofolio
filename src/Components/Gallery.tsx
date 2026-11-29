"use client";

import { projects } from "@/data/projects";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/Components/ui/section-header";
import { StaggerContainer, StaggerItem } from "@/Components/ui/motion";
import { Button } from "@/Components/ui/button";

const Gallery: React.FC = () => {
  const featured = projects.slice(0, 3);

  return (
    <section className="section-container">
      <SectionHeader
        label="Selected Work"
        title="Featured Projects"
        description="Production platforms and full-stack web applications built for speed, clarity, and scale."
      />

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((project) => (
          <StaggerItem key={project.id}>
            <Link href={`/projects/${project.id}`} className="block group h-full">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col h-full overflow-hidden rounded-2xl border border-border bg-surface hover:border-primary/60 transition-colors"
              >
                <div className="relative h-52 overflow-hidden border-b border-border bg-surface-elevated">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={480}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 p-2 rounded-full bg-black/65 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={17}
                      className="text-muted group-hover:text-primary transition-colors shrink-0"
                    />
                  </div>
                  <p className="mt-2.5 text-sm md:text-base text-muted leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <div className="mt-10">
        <Button href="/projects" variant="outline" size="md">
          View All Projects <ArrowUpRight size={17} />
        </Button>
      </div>
    </section>
  );
};

export default Gallery;
