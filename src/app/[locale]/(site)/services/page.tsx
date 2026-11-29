import type { Metadata } from "next";
import type { Service } from "@prisma/client";
import { getServices } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ServiceCard } from "@/components/site/cards/service-card";
import { CTA } from "@/components/site/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { serviceGroups, otherServicesGroup } from "@/config/service-groups";
import { toFaDigits } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "خدمات — طراحی وب‌سایت، نرم‌افزار و اتوماسیون",
  description:
    "همه‌ی خدمات نرم‌افزاری برای رشد کسب‌وکار شما: طراحی وب‌سایت و فروشگاه، اپلیکیشن وب، ربات تلگرام، CRM، اتوماسیون و نرم‌افزار سفارشی.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();
  const bySlug = new Map(services.map((s) => [s.slug, s]));
  const grouped = new Set<string>();

  const groups = serviceGroups
    .map((g) => {
      const items = g.slugs
        .map((slug) => bySlug.get(slug))
        .filter((s): s is Service => !!s);
      items.forEach((s) => grouped.add(s.slug));
      return { ...g, items };
    })
    .filter((g) => g.items.length > 0);

  const rest = services.filter((s) => !grouped.has(s.slug));
  if (rest.length) groups.push({ ...otherServicesGroup, slugs: [], items: rest });

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "خدمات", url: "/services" }])} />
      <PageHeader
        eyebrow="خدمات"
        title="راهکارهای نرم‌افزاری برای هر نیاز کسب‌وکار"
        description="نیازتان را از دسته‌های زیر پیدا کنید. اگر مطمئن نیستید کدام مناسب است، در جلسه‌ی مشاوره‌ی رایگان با هم انتخاب می‌کنیم."
        breadcrumbs={[{ name: "خدمات", href: "/services" }]}
      />

      {/* Quick jump */}
      <nav aria-label="دسته‌بندی خدمات" className="sticky top-16 z-30 border-b border-border bg-background/90 backdrop-blur-xl md:top-18">
        <div className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              {g.title}
            </a>
          ))}
        </div>
      </nav>

      <Section className="!pt-10 md:!pt-14">
        <div className="space-y-14 md:space-y-20">
          {groups.map((g, gi) => (
            <section key={g.id} id={g.id} className="scroll-mt-36" aria-labelledby={`${g.id}-title`}>
              <div className="mb-6 flex items-end justify-between gap-4 border-b border-rule-strong pb-4 md:mb-8">
                <div>
                  <h2 id={`${g.id}-title`} className="text-2xl md:text-3xl">
                    {g.title}
                  </h2>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">{g.description}</p>
                </div>
                <span className="ledger-figure shrink-0 text-xs text-muted-foreground" dir="ltr">
                  {toFaDigits(String(gi + 1).padStart(2, "0"))} · {toFaDigits(g.items.length)}
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {g.items.map((service, i) => (
                  <Reveal key={service.id} delay={i % 3}>
                    <ServiceCard service={service} />
                  </Reveal>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
