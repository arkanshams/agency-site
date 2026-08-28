import { getLocale, getTranslations } from "next-intl/server";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { toFaDigits } from "@/lib/utils";

export async function Process() {
  const [t, locale] = await Promise.all([
    getTranslations("process"),
    getLocale(),
  ]);
  const steps = t.raw("steps") as { title: string; description: string }[];
  const num = (n: number) => (locale === "fa" ? toFaDigits(n) : String(n));

  return (
    <Section>
      <SectionHeading
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
      />

      <div className="relative mt-16">
        <div className="absolute inset-x-0 top-8 hidden h-px bg-gradient-to-l from-transparent via-border to-transparent lg:block" />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i}>
              <div className="relative flex flex-col items-center text-center lg:items-start lg:text-start">
                <div className="relative z-10 mb-5 grid h-16 w-16 place-items-center rounded-2xl border border-border bg-card text-xl font-black text-primary shadow-soft">
                  {num(i + 1)}
                </div>
                <h3 className="mb-2 text-lg font-bold">{step.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
