import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { getServiceBySlug, getServices } from "@/lib/queries";
import { serviceGroups } from "@/config/service-groups";
import { pageMetadata } from "@/lib/seo";
import { toFaDigits } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { Accordion } from "@/components/ui/accordion";
import { Markdown } from "@/components/site/markdown";
import { ServiceCard } from "@/components/site/cards/service-card";
import { CTA } from "@/components/site/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/schema";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle || service.title,
    description: service.metaDesc || service.shortDesc,
    path: `/services/${service.slug}`,
    ogTitle: service.title,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const all = await getServices();
  // Same group first, so "related" really means related; fill up from the rest.
  const group = serviceGroups.find((g) => g.slugs.includes(slug))?.slugs ?? [];
  const others = all.filter((s) => s.slug !== slug);
  const related = [
    ...others.filter((s) => group.includes(s.slug)),
    ...others.filter((s) => !group.includes(s.slug)),
  ].slice(0, 3);

  const crumbs = [
    { name: "خدمات", url: "/services" },
    { name: service.title, url: `/services/${service.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema(crumbs),
          ...(service.faqsList.length ? [faqSchema(service.faqsList)] : []),
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid opacity-50" />
          <div className="absolute -top-16 start-1/4 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
        </div>
        <div className="container-page py-12 md:py-16">
          <div className="mb-6">
            <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.url }))} />
          </div>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl gradient-brand text-primary-foreground shadow-soft">
                <Icon name={service.icon} className="h-8 w-8" />
              </div>
              <h1 className="max-w-2xl text-3xl font-black leading-tight text-balance md:text-4xl lg:text-5xl">
                {service.heroTitle}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                {service.heroSubtitle}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="btn-shine inline-flex h-12 items-center justify-center gap-2 rounded-full gradient-brand px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-glow"
                >
                  درخواست مشاوره‌ی رایگان
                  <ArrowLeft className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-7 text-sm font-semibold transition-all hover:border-primary/40"
                >
                  دیدن نمونه‌کارها
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="mb-5 text-2xl font-bold md:text-3xl">
              درباره‌ی {service.title}
            </h2>
            <Markdown content={service.overview} />
          </div>

          {/* Sticky sidebar CTA */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-soft">
              <h3 className="text-lg font-bold">سؤالی دارید؟</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                بگویید چه می‌خواهید تا زمان و هزینه‌ی تقریبی را بگویم. مشاوره‌ی
                اولیه رایگان است.
              </p>
              <Link
                href="/contact"
                className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full gradient-brand text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                پیام بدهید
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </Section>

      {/* Benefits */}
      {service.benefitsList.length > 0 && (
        <Section className="bg-surface">
          <SectionHeading
            eyebrow="مزایا"
            title="چه کمکی به شما می‌کند؟"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefitsList.map((b, i) => (
              <Reveal key={i} delay={i % 4}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon name={b.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-bold">{b.title}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {b.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Features */}
      {service.featuresList.length > 0 && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="start"
                eyebrow="امکانات"
                title="چه چیزی تحویل می‌گیرید"
                description="بسته به نیازتان می‌شود بخش‌هایی را کم یا زیاد کرد."
              />
            </div>
            <div className="lg:col-span-7">
              <ul className="grid gap-4 sm:grid-cols-2">
                {service.featuresList.map((f, i) => (
                  <Reveal as="li" key={i} delay={i % 2}>
                    <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                        <Check className="h-4 w-4" />
                      </span>
                      <span className="text-sm leading-7">{f}</span>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}

      {/* Process */}
      {service.processList.length > 0 && (
        <Section className="bg-surface">
          <SectionHeading
            eyebrow="روند کار"
            title="از اولین پیام تا تحویل"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.processList.map((step, i) => (
              <Reveal key={i} delay={i}>
                <div className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-xl font-black text-primary">
                    {toFaDigits(i + 1)}
                  </span>
                  <h3 className="mb-2 font-bold">{step.title}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* FAQ */}
      {service.faqsList.length > 0 && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="start"
                eyebrow="سؤالات متداول"
                title={`پرسش‌های رایج درباره‌ی ${service.title}`}
              />
            </div>
            <div className="lg:col-span-7">
              <Accordion items={service.faqsList} />
            </div>
          </div>
        </Section>
      )}

      {/* Related services (internal links) */}
      {related.length > 0 && (
        <Section className="bg-surface">
          <SectionHeading eyebrow="خدمات مرتبط" title="شاید این‌ها هم به کارتان بیاید" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s, i) => (
              <Reveal key={s.id} delay={i}>
                <ServiceCard service={s} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <CTA />
    </>
  );
}
