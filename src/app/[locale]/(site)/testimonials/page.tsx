import type { Metadata } from "next";
import { getTestimonials } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { isSampleTestimonial } from "@/lib/sample-content";
import { isImportedReview } from "@/lib/reviews/source";
import { toFaDigits } from "@/lib/utils";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { RatingStars } from "@/components/ui/rating-stars";
import { TestimonialCard } from "@/components/site/cards/testimonial-card";
import { CTA } from "@/components/site/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { reviewSchema, breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata(): Promise<Metadata> {
  const testimonials = await getTestimonials();
  return pageMetadata({
    title: "نظرات مشتریان — تجربه‌ی همکاری",
    description:
      "نظر کارفرماهایی که برای ساخت سایت، ربات تلگرام و نرم‌افزار با ارکان شمس کار کرده‌اند، همراه با عنوان پروژه.",
    path: "/testimonials",
    // Indexed once at least one genuine review exists.
    noIndex: testimonials.every(isSampleTestimonial),
  });
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials();
  // Samples never count towards the rating, on the page or in structured data.
  const real = testimonials.filter((t) => !isSampleTestimonial(t));
  // Google forbids review markup for ratings collected on another site.
  const own = real.filter((t) => !isImportedReview(t));
  const avg = real.reduce((s, t) => s + t.rating, 0) / Math.max(1, real.length);

  return (
    <>
      <JsonLd
        data={[
          ...(own.length > 0
            ? [
                reviewSchema(
                  own.map((t) => ({
                    clientName: t.clientName,
                    rating: t.rating,
                    review: t.review,
                  }))
                ),
              ]
            : []),
          breadcrumbSchema([{ name: "نظرات مشتریان", url: "/testimonials" }]),
        ]}
      />
      <PageHeader
        eyebrow="نظرات مشتریان"
        title="مشتری‌ها چه می‌گویند؟"
        description="نظر کارفرماهایی که با هم کار کرده‌ایم، همراه با عنوان پروژه؛ جدیدترین‌ها اول."
        breadcrumbs={[{ name: "نظرات مشتریان", href: "/testimonials" }]}
      >
        {real.length > 0 && (
          <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-border bg-card px-6 py-4 shadow-soft">
            <div className="text-3xl font-black gradient-text">
              {toFaDigits(avg.toFixed(1)).replace(".", "٫")}
            </div>
            <div>
              <RatingStars rating={Math.round(avg)} />
              <div className="mt-1 text-xs text-muted-foreground">
                میانگین از {toFaDigits(real.length)} نظر
              </div>
            </div>
          </div>
        )}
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
