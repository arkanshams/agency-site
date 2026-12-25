import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getPosts, getTags } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/ui/reveal";
import { PostCard } from "@/components/site/cards/post-card";
import { BlogSidebar } from "@/components/site/blog-sidebar";
import { Pagination } from "@/components/site/pagination";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateStaticParams() {
  const tags = await getTags();
  return tags.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tag = await prisma.tag.findUnique({ where: { slug } });
  if (!tag) return {};
  return pageMetadata({
    title: `#${tag.name} — مقالات`,
    description: `همه‌ی مقالات با برچسب ${tag.name}.`,
    path: `/blog/tag/${tag.slug}`,
    // Thin listings that repeat the blog index: crawlable, not indexed.
    noIndex: true,
  });
}

export default async function TagPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const tag = await prisma.tag.findUnique({ where: { slug } });
  if (!tag) notFound();

  const page = Number(pageParam) || 1;
  const { items, totalPages } = await getPosts({ page, tagSlug: slug });

  const crumbs = [
    { name: "وبلاگ", url: "/blog" },
    { name: `#${tag.name}`, url: `/blog/tag/${tag.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHeader
        eyebrow="برچسب"
        title={`#${tag.name}`}
        description={`مقالاتی که با برچسب «${tag.name}» منتشر شده‌اند.`}
        breadcrumbs={crumbs.map((c) => ({ name: c.name, href: c.url }))}
      />

      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border py-20 text-center text-muted-foreground">
                مقاله‌ای با این برچسب یافت نشد.
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {items.map((post, i) => (
                  <Reveal key={post.id} delay={i % 2}>
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </div>
            )}
            <Pagination
              page={page}
              totalPages={totalPages}
              makeHref={(p) => `/blog/tag/${slug}?page=${p}`}
            />
          </div>
          <div className="lg:col-span-4">
            <BlogSidebar />
          </div>
        </div>
      </div>
    </>
  );
}
