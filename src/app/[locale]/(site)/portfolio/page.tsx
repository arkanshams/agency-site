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
  title: "نمونه‌کارها — سایت، ربات و نرم‌افزار",
  description:
    "نمونه‌کارهای ارکان شمس: سایت، فروشگاه اینترنتی، ربات تلگرام و نرم‌افزار سفارشی. در هر پروژه مشکل، راه‌حل و امکانات ساخته‌شده را می‌بینید.",
  path: "/portfolio",
});

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category = "all" } = await searchParams;
  const [projects, all] = await Promise.all([getProjects(category), getProjects()]);
  // Only offer filters that lead somewhere.
  const categories = projectCategories.filter(
    (c) => c.key === "all" || all.some((p) => p.category === c.key)
  );

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "نمونه‌کارها", url: "/portfolio" }])} />
      <PageHeader
        eyebrow="نمونه‌کارها"
        title="پروژه‌هایی که ساخته‌ام"
        description="در هر پروژه می‌بینید مشکل چه بود، چه چیزی ساختم و چه امکاناتی دارد."
        breadcrumbs={[{ name: "نمونه‌کارها", href: "/portfolio" }]}
      />

      <Section>
        {/* Filters */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => {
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
