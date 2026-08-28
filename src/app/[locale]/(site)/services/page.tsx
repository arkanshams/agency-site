import type { Metadata } from "next";
import { getServices } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ServiceCard } from "@/components/site/cards/service-card";
import { CTA } from "@/components/site/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "خدمات — طراحی وب‌سایت، نرم‌افزار و اتوماسیون",
  description:
    "همه‌ی خدمات نرم‌افزاری برای رشد کسب‌وکار شما: طراحی وب‌سایت و فروشگاه، اپلیکیشن وب، ربات تلگرام، CRM، اتوماسیون و نرم‌افزار سفارشی.",
  path: "/services",
});

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([{ name: "خدمات", url: "/services" }])}
      />
      <PageHeader
        eyebrow="خدمات"
        title="راهکارهای نرم‌افزاری برای هر نیاز کسب‌وکار"
        description="از یک وب‌سایت ساده تا یک سیستم سازمانی پیچیده؛ یک همکار فنی برای تمام مسیر رشد دیجیتال شما."
        breadcrumbs={[{ name: "خدمات", href: "/services" }]}
      />

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i % 3}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
