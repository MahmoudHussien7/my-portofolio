import SEO from "@/Components/SEO";
import Hero from "@/Components/Hero";
import TechTicker from "@/Components/TechTicker";
import Features from "@/Components/Features";
import Gallery from "@/Components/Gallery";
import About from "@/Components/About";
import CTA from "@/Components/CTA";
import Contact from "@/Components/Contact";
import ThreeStepsSection from "@/Components/ThreeSteps";
import ExperienceJourney from "@/Components/ExperienceJourney";
import {
  PAGE_SEO,
  buildPersonSchema,
  buildWebPageSchema,
  buildWebSiteSchema,
} from "@/lib/seo";

export default function Home() {
  return (
    <>
      <SEO
        seo={PAGE_SEO.home}
        schema={[
          buildWebSiteSchema(),
          buildPersonSchema(),
          buildWebPageSchema(PAGE_SEO.home),
        ]}
      />
      <Hero />
      <TechTicker />
      <Features />
      <About />
      <Gallery />
      <ExperienceJourney />
      <ThreeStepsSection />
      <CTA />
      <Contact />
    </>
  );
}
