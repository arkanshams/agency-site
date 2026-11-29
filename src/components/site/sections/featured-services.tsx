import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getFeaturedServices } from "@/lib/queries";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ServiceCard } from "@/components/site/cards/service-card";

export async function FeaturedServices() {
  const [services, t, tA] = await Promise.all([
    getFeaturedServices(6),
    getTranslations("servicesSec"),
    getTranslations("actions"),
  ]);

  return (
    <Section id="services">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <div className="mt-10 grid gap-3 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.id} delay={i % 3}>
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-primary/40"
        >
          {tA("allServices")}
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  );
}
