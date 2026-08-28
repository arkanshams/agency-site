import { Hero } from "@/components/site/sections/hero";
import { Logos } from "@/components/site/sections/logos";
import { Stats } from "@/components/site/sections/stats";
import { FeaturedServices } from "@/components/site/sections/featured-services";
import { WhyChoose } from "@/components/site/sections/why-choose";
import { Process } from "@/components/site/sections/process";
import { PortfolioPreview } from "@/components/site/sections/portfolio-preview";
import { TestimonialsSection } from "@/components/site/sections/testimonials-section";
import { LatestPosts } from "@/components/site/sections/latest-posts";
import { FaqSection } from "@/components/site/sections/faq-section";
import { CTA } from "@/components/site/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import {
  organizationSchema,
  personSchema,
  websiteSchema,
} from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[organizationSchema(), personSchema(), websiteSchema()]} />
      <Hero />
      <Logos />
      <Stats />
      <FeaturedServices />
      <WhyChoose />
      <Process />
      <PortfolioPreview />
      <TestimonialsSection />
      <LatestPosts />
      <FaqSection />
      <CTA />
    </>
  );
}
