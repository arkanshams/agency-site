import type { Metadata } from "next";
import { getTestimonials } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { toFaDigits } from "@/lib/utils";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { RatingStars } from "@/components/ui/rating-stars";
import { TestimonialCard } from "@/components/site/cards/testimonial-card";
import { CTA } from "@/components/site/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { reviewSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "نظرات مشتریان — تجربه‌ی همکاری",
  description:
    "نظرات و تجربه‌ی واقعی کسب‌وکارهایی که با من همکاری کرده‌اند. رضایت مشتری، بهترین معرفی‌نامه‌ی من است.",
  path: "/testimonials",
});

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();
  const avg =
    testimonials.reduce((s, t) => s + t.rating, 0) /
    Math.max(1, testimonials.length);

  return (
    <>
      <JsonLd
        data={[
          reviewSchema(
            testimonials.map((t) => ({
              clientName: t.clientName,
              rating: t.rating,
              review: t.review,
            }))
          ),
          breadcrumbSchema([{ name: "نظرات مشتریان", url: "/testimonials" }]),
        ]}
      />
      <PageHeader
        eyebrow="نظرات مشتریان"
        title="آنچه مشتریان درباره‌ی همکاری می‌گویند"
        description="اعتماد و رضایت کسب‌وکارهایی که با هم کار کردیم، ارزشمندترین دستاورد من است."
        breadcrumbs={[{ name: "نظرات مشتریان", href: "/testimonials" }]}
      >
        <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-border bg-card px-6 py-4 shadow-soft">
          <div className="text-3xl font-black gradient-text">
            {toFaDigits(avg.toFixed(1))}
          </div>
          <div>
            <RatingStars rating={Math.round(avg)} />
            <div className="mt-1 text-xs text-muted-foreground">
              میانگین از {toFaDigits(testimonials.length)} نظر
            </div>
          </div>
        </div>
      </PageHeader>

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i % 3}>
              <TestimonialCard testimonial={t} />
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
