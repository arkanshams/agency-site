import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getFeaturedProjects } from "@/lib/queries";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/site/cards/project-card";

export async function PortfolioPreview() {
  const [projects, t, tA] = await Promise.all([
    getFeaturedProjects(3),
    getTranslations("portfolioSec"),
    getTranslations("actions"),
  ]);
  if (projects.length === 0) return null;

  return (
    <Section className="bg-surface">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          align="start"
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
          className="max-w-xl"
        />
        <Link
          href="/portfolio"
          className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-primary/40"
        >
          {tA("allPortfolio")}
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
