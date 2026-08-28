import {
  Target,
  MessageSquare,
  ShieldCheck,
  Gauge,
  Repeat,
  Headset,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const icons = [Target, MessageSquare, Gauge, ShieldCheck, Repeat, Headset];

export async function WhyChoose() {
  const t = await getTranslations("why");
  const items = t.raw("items") as { title: string; description: string }[];

  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((reason, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={reason.title} delay={i % 3}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mb-2 text-lg font-bold">{reason.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
