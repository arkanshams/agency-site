import { getTranslations } from "next-intl/server";
import { getFaqs } from "@/lib/queries";
import { Section, SectionHeading } from "@/components/ui/section";
import { Accordion } from "@/components/ui/accordion";

export async function FaqSection() {
  const [faqs, t] = await Promise.all([
    getFaqs(),
    getTranslations("faqSec"),
  ]);
  if (faqs.length === 0) return null;

  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="start"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </div>
        <div className="lg:col-span-7">
          <Accordion items={faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
        </div>
      </div>
    </Section>
  );
}
