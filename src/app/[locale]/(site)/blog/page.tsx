import type { Metadata } from "next";
import { getPosts } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { toFaDigits } from "@/lib/utils";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/ui/reveal";
import { PostCard } from "@/components/site/cards/post-card";
import { BlogSidebar } from "@/components/site/blog-sidebar";
import { Pagination } from "@/components/site/pagination";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

const meta = pageMetadata({
  title: "وبلاگ — راهنمای سایت، ربات و نرم‌افزار",
  description:
    "راهنماهای کوتاه درباره‌ی طراحی وب‌سایت، هزینه‌ی سایت، ربات تلگرام، اتوماسیون، CRM و هوش مصنوعی، به زبان ساده.",
  path: "/blog",
});

export const metadata: Metadata = {
  ...meta,
  // Lets feed readers find the RSS feed from the blog address.
  alternates: { ...meta.alternates, types: { "application/rss+xml": "/rss.xml" } },
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string }>;
}) {
  const { page: pageParam, q } = await searchParams;
  const page = Number(pageParam) || 1;
  const { items, totalPages, total } = await getPosts({ page, search: q });

  const makeHref = (p: number) =>
    q ? `/blog?q=${encodeURIComponent(q)}&page=${p}` : `/blog?page=${p}`;

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "وبلاگ", url: "/blog" }])} />
      <PageHeader
        eyebrow="وبلاگ"
        title="راهنماهای ساده درباره‌ی سایت، ربات و نرم‌افزار"
        description="نوشته‌هایی کوتاه و بدون اصطلاح فنی، برای وقتی که می‌خواهید پیش از سفارش بدانید چه چیزی لازم دارید."
        breadcrumbs={[{ name: "وبلاگ", href: "/blog" }]}
      />

      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {q && (
              <p className="mb-8 text-sm text-muted-foreground">
                {total > 0
                  ? `${toFaDigits(total)} نتیجه برای «${q}»`
                  : `نتیجه‌ای برای «${q}» پیدا نشد.`}
              </p>
            )}

            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border py-20 text-center text-muted-foreground">
                مقاله‌ای پیدا نشد.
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

            <Pagination page={page} totalPages={totalPages} makeHref={makeHref} />
          </div>

          <div className="lg:col-span-4">
            <BlogSidebar query={q} />
          </div>
        </div>
      </div>
    </>
  );
}
