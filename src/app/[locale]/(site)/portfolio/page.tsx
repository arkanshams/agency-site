import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { getProjects } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/site/cards/project-card";
import { CTA } from "@/components/site/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { projectCategories } from "../../../../../prisma/data/projects";

export const metadata: Metadata = pageMetadata({
  title: "نمونه‌کارها — مطالعات موردی پروژه‌ها",
  description:
    "مجموعه‌ای از پروژه‌های موفق: فروشگاه اینترنتی، اپلیکیشن وب، CRM، ربات تلگرام و داشبورد. نتایج واقعی برای کسب‌وکارهای واقعی.",
  path: "/portfolio",
});

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "all" } = await searchParams;
  const projects = await getProjects(category);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "نمونه‌کارها", url: "/portfolio" }])} />
      <PageHeader
        eyebrow="نمونه‌کارها"
        title="از مسئله‌ی کسب‌وکار تا راهکار نرم‌افزاری"
        description="هر پروژه یک داستان است: مشکل کسب‌وکار، راهکاری که ساختم و نتیجه‌ای که به‌دست آمد."
        breadcrumbs={[{ name: "نمونه‌کارها", href: "/portfolio" }]}
      />

      <Section>
        {/* Filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {projectCategories.map((cat) => {
            const active = category === cat.key;
            return (
              <Link
                key={cat.key}
                href={cat.key === "all" ? "/portfolio" : `/portfolio?category=${cat.key}`}
                className={cn(
                  "rounded-full border px-5 py-2 text-sm font-medium transition-all",
                  active
                    ? "gradient-brand border-transparent text-primary-foreground shadow-soft"
                    : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                )}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>

        {projects.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">
            برای این دسته‌بندی هنوز نمونه‌کاری ثبت نشده است.
          </p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <Reveal key={project.id} delay={i % 3}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <CTA />
    </>
  );
}
