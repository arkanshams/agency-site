import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getPosts, getCategories } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/ui/reveal";
import { PostCard } from "@/components/site/cards/post-card";
import { BlogSidebar } from "@/components/site/blog-sidebar";
import { Pagination } from "@/components/site/pagination";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) return {};
  return pageMetadata({
    title: `${category.name} — مقالات`,
    description:
      category.description || `مقالات دسته‌بندی ${category.name} در وبلاگ.`,
    path: `/blog/category/${category.slug}`,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const { page: pageParam } = await searchParams;
  const category = await prisma.category.findUnique({ where: { slug } });
  if (!category) notFound();

  const page = Number(pageParam) || 1;
  const { items, totalPages } = await getPosts({ page, categorySlug: slug });

  const crumbs = [
    { name: "وبلاگ", url: "/blog" },
    { name: category.name, url: `/blog/category/${category.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHeader
        eyebrow="دسته‌بندی"
        title={category.name}
        description={category.description || undefined}
        breadcrumbs={crumbs.map((c) => ({ name: c.name, href: c.url }))}
      />

      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border py-20 text-center text-muted-foreground">
                هنوز مقاله‌ای در این دسته‌بندی منتشر نشده است.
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
              makeHref={(p) => `/blog/category/${slug}?page=${p}`}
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
