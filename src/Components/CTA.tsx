"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/Components/ui/button";

const CTA: React.FC = () => {
  return (
    <section className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-border bg-surface px-8 py-14 md:px-12"
      >
        <div>
          <p className="kicker">Next</p>
          <h2 className="mt-3 text-4xl md:text-5xl text-foreground">
            If it needs a UI, an API, and a database, I can own it.
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Tell me what you are building. I will tell you how I would ship it.
          </p>
          <div className="mt-8">
            <Button href="/contact" size="lg">
              Get in touch <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CTA;
