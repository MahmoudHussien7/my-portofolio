import SEO from "@/Components/SEO";
import About from "@/Components/About";
import Features from "@/Components/Features";
import { Experience } from "@/Components/Exp";
import CTA from "@/Components/CTA";
import {
  PAGE_SEO,
  buildPersonSchema,
  buildWebPageSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo";

const AboutPage = () => {
  return (
    <>
      <SEO
        seo={PAGE_SEO.about}
        schema={[
          buildWebPageSchema(PAGE_SEO.about),
          buildPersonSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <About headingLevel="h1" />
      <Features />
      <Experience />
      <CTA />
    </>
  );
};

export default AboutPage;
