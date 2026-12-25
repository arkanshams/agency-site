import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, Check, Quote } from "lucide-react";
import { getProjectBySlug, getProjects } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { isSampleProject } from "@/lib/sample-content";
import { toFaDigits } from "@/lib/utils";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ProjectCover, isImageSrc } from "@/components/ui/project-cover";
import { Lightbox, LightboxTrigger, type LightboxImage } from "@/components/ui/lightbox";
import { getContentMode } from "@/lib/settings";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Markdown } from "@/components/site/markdown";
import { Avatar } from "@/components/ui/avatar";
import { ProjectCard } from "@/components/site/cards/project-card";
import { CTA } from "@/components/site/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { projectCategories } from "../../../../../../prisma/data/projects";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} — مطالعه‌ی موردی`,
    description: project.summary,
    path: `/portfolio/${project.slug}`,
    ogTitle: project.title,
    noIndex: isSampleProject(project),
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const content = await getContentMode();
  // Only real screenshots belong in the gallery.
  const gallery = project.galleryList.filter(isImageSrc);

  const catLabel =
    projectCategories.find((c) => c.key === project.category)?.label ?? "پروژه";
  const crumbs = [
    { name: "نمونه‌کارها", url: "/portfolio" },
    { name: project.title, url: `/portfolio/${project.slug}` },
  ];

  // Real images only (the drawn fallback cover isn't worth enlarging).
  const hasCover = isImageSrc(project.cover);
  const viewerImages: LightboxImage[] = [
    ...(hasCover ? [{ src: project.cover!, alt: project.title }] : []),
    ...gallery.map((g, i) => ({ src: g, alt: `${project.title} — تصویر ${toFaDigits(i + 1)}` })),
  ];
  const galleryOffset = hasCover ? 1 : 0;

  const coverEl = (
    <ProjectCover
      seed={project.slug}
      category={project.category}
      cover={project.cover}
      alt={project.title}
      priority
      // Full container width (max 80rem minus 2rem padding each side).
      sizes="(min-width: 1280px) 1216px, 100vw"
      quality={90}
      // Real screenshots keep their 16:10 frame; the drawn mockup can go wider.
      className={
        hasCover ? "aspect-[16/10] w-full" : "aspect-[16/10] w-full sm:aspect-[21/9]"
      }
    />
  );

  return (
    <Lightbox images={viewerImages}>
      <JsonLd data={breadcrumbSchema(crumbs)} />

      {/* Hero */}
      <section className="container-page pt-10">
        <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.url }))} />
        <div className="mt-6">
          <span className="mb-3 inline-block rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
            {catLabel}
          </span>
          <h1 className="max-w-3xl text-3xl font-black leading-tight text-balance md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            {project.summary}
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-border shadow-soft-lg">
          {hasCover ? (
            <LightboxTrigger index={0} label={project.title}>
              {coverEl}
            </LightboxTrigger>
          ) : (
            coverEl
          )}
        </div>
      </section>

      {/* Project overview */}
      {project.description.trim() && (
        <Section className="!pb-0 !pt-12 md:!pt-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-5 font-sans text-2xl font-bold">درباره‌ی پروژه</h2>
            <Markdown content={project.description} />
          </div>
        </Section>
      )}

      {/* Results */}
      {project.resultsList.length > 0 && (
        <Section className="!py-14">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="font-sans text-lg font-bold">نتیجه برای کسب‌وکار</h2>
              {content.placeholder && (
                <span className="rounded-full border border-dashed border-rule-strong px-2.5 py-0.5 text-xs text-muted-foreground">
                  اعداد نمونه
                </span>
              )}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {project.resultsList.map((r, i) => (
                <Reveal key={i} delay={i} className="rounded-2xl bg-surface p-4 text-center">
                  <div className="ledger-figure text-3xl font-bold text-primary md:text-4xl">
                    {r.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">{r.label}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Problem + Solution */}
      <Section className="!pt-0">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-danger/10 text-danger text-sm font-black">
                ؟
              </span>
              چالش
            </h2>
            <Markdown content={project.problem} />
          </div>
          <div>
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-success/10 text-success">
                <Check className="h-5 w-5" />
              </span>
              راهکار
            </h2>
            <Markdown content={project.solution} />
          </div>
        </div>
      </Section>

      {/* Features */}
      {project.featuresList.length > 0 && (
        <Section className="bg-surface">
          <SectionHeading eyebrow="امکانات" title="چه چیزی ساخته شد" />
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
            {project.featuresList.map((f, i) => (
              <Reveal key={i} delay={i % 2}>
                <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary-soft text-primary">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-sm leading-7">{f}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <Section>
          <SectionHeading eyebrow="گالری" title="نمایی از پروژه" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g, i) => (
              <Reveal key={g} delay={i % 3}>
                <LightboxTrigger
                  index={galleryOffset + i}
                  label={`${project.title} — تصویر ${toFaDigits(i + 1)}`}
                  className="overflow-hidden rounded-2xl"
                >
                  <ProjectCover
                    seed={g}
                    cover={g}
                    alt={`${project.title} — تصویر ${toFaDigits(i + 1)}`}
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    quality={90}
                    className="aspect-[4/3] w-full rounded-2xl border border-border shadow-soft transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </LightboxTrigger>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* Client quote */}
      {project.clientQuote && (
        <Section className="bg-surface">
          <figure className="mx-auto max-w-3xl text-center">
            <Quote className="mx-auto mb-6 h-12 w-12 text-primary/25" />
            <blockquote className="text-xl font-medium leading-9 text-balance md:text-2xl">
              «{project.clientQuote}»
            </blockquote>
            <figcaption className="mt-8 flex items-center justify-center gap-3">
              <Avatar name={project.clientName || "مشتری"} size={48} />
              <div className="text-start">
                <div className="font-bold">{project.clientName}</div>
                {project.clientCompany && (
                  <div className="text-sm text-muted-foreground">
                    {project.clientCompany}
                  </div>
                )}
              </div>
            </figcaption>
          </figure>
        </Section>
      )}

      {/* Related */}
      {project.related.length > 0 && (
        <Section>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">پروژه‌های مرتبط</h2>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              همه
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {project.related.map((p, i) => (
              <Reveal key={p.id} delay={i}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <CTA />
    </Lightbox>
  );
}
