import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { Clock, CalendarDays } from "lucide-react";
import { getPostBySlug, getPosts } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import { absoluteUrl, formatDateFa, toFaDigits } from "@/lib/utils";
import { extractToc } from "@/lib/toc";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ArticleCover } from "@/components/ui/project-cover";
import { Avatar } from "@/components/ui/avatar";
import { Markdown } from "@/components/site/markdown";
import { TableOfContents } from "@/components/site/toc";
import { ShareButtons } from "@/components/site/share-buttons";
import { ReadingProgress } from "@/components/site/reading-progress";
import { Reveal } from "@/components/ui/reveal";
import { PostCard } from "@/components/site/cards/post-card";
import { Section } from "@/components/ui/section";
import { NewsletterForm } from "@/components/site/newsletter-form";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

export async function generateStaticParams() {
  const { items } = await getPosts({ perPage: 100 });
  return items.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle || post.title,
    description: post.metaDesc || post.excerpt,
    path: `/blog/${post.slug}`,
    ogTitle: post.title,
    type: "article",
    publishedTime: post.publishedAt?.toISOString(),
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  // Increment view count (best-effort, non-blocking of correctness).
  prisma.post
    .update({ where: { id: post.id }, data: { views: { increment: 1 } } })
    .catch(() => {});

  const toc = extractToc(post.content);
  const url = absoluteUrl(`/blog/${post.slug}`);
  const crumbs = [
    { name: "وبلاگ", url: "/blog" },
    ...(post.category
      ? [{ name: post.category.name, url: `/blog/category/${post.category.slug}` }]
      : []),
    { name: post.title, url: `/blog/${post.slug}` },
  ];

  return (
    <>
      <ReadingProgress />
      <JsonLd
        data={[
          articleSchema({
            title: post.title,
            excerpt: post.excerpt,
            slug: post.slug,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
            cover: post.cover,
            authorName: post.author.name,
          }),
          breadcrumbSchema(crumbs),
        ]}
      />

      {/* Header */}
      <section className="container-page pt-10">
        <Breadcrumbs items={crumbs.map((c) => ({ name: c.name, href: c.url }))} />
        <div className="mx-auto mt-8 max-w-3xl text-center">
          {post.category && (
            <Link
              href={`/blog/category/${post.category.slug}`}
              className="mb-4 inline-block rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary"
            >
              {post.category.name}
            </Link>
          )}
          <h1 className="text-3xl font-black leading-tight text-balance md:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            {post.excerpt}
          </p>

          <div className="mt-8 flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Avatar name={post.author.name} src={post.author.avatar} size={32} />
              {post.author.name}
            </span>
            <span className="h-4 w-px bg-border" />
            {post.publishedAt && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4" />
                {formatDateFa(post.publishedAt)}
              </span>
            )}
            <span className="h-4 w-px bg-border" />
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {toFaDigits(post.readingTime)} دقیقه مطالعه
            </span>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl border border-border shadow-soft-lg">
          <ArticleCover
            seed={post.slug}
            categorySlug={post.category?.slug}
            cover={post.cover}
            alt={post.title}
            priority
            // Hero sits in a max-w-5xl (64rem) column.
            sizes="(min-width: 1088px) 1024px, 100vw"
            quality={90}
            className="aspect-[16/9] w-full sm:aspect-[21/9]"
          />
        </div>
      </section>

      {/* Body */}
      <div className="container-page py-14">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-12">
          {/* TOC */}
          <div className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              <TableOfContents items={toc} />
            </div>
          </div>

          {/* Article */}
          <article className="lg:col-span-9">
            <Markdown content={post.content} />

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-2 border-t border-border pt-8">
                {post.tags.map((t) => (
                  <Link
                    key={t.id}
                    href={`/blog/tag/${t.slug}`}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    #{t.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Share */}
            <div className="mt-8">
              <ShareButtons url={url} title={post.title} />
            </div>

            {/* Author box */}
            <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft sm:flex-row sm:items-center">
              <Avatar name={post.author.name} src={post.author.avatar} size={64} />
              <div>
                <div className="text-xs text-muted-foreground">نویسنده</div>
                <div className="text-lg font-bold">{post.author.name}</div>
                {post.author.bio && (
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">
                    {post.author.bio}
                  </p>
                )}
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8 rounded-2xl panel-ink p-6 shadow-soft sm:p-8">
              <h3 className="text-lg font-bold">این مطلب مفید بود؟</h3>
              <p className="mt-2 max-w-md text-sm text-slate-300">
                در خبرنامه عضو شوید تا جدیدترین مقالات و نکات کسب‌وکار را دریافت کنید.
              </p>
              <div className="mt-4 max-w-md">
                <NewsletterForm />
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Related */}
      {post.related.length > 0 && (
        <Section className="bg-surface">
          <h2 className="mb-10 text-center text-2xl font-bold md:text-3xl">
            مقالات مرتبط
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {post.related.map((p, i) => (
              <Reveal key={p.id} delay={i}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
