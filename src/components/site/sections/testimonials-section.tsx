import { getTranslations } from "next-intl/server";
import { getTestimonials } from "@/lib/queries";
import { Section, SectionHeading } from "@/components/ui/section";
import { TestimonialsSlider } from "./testimonials-slider";

export async function TestimonialsSection() {
  const [testimonials, t] = await Promise.all([
    getTestimonials(),
    getTranslations("testimonialsSec"),
  ]);
  if (testimonials.length === 0) return null;

  return (
    <Section>
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />
      <div className="mt-14">
        <TestimonialsSlider testimonials={testimonials} />
      </div>
    </Section>
  );
}
