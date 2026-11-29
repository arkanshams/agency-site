import { Link } from "@/i18n/navigation";
import { Clock, ArrowLeft } from "lucide-react";
import { ArticleCover } from "@/components/ui/project-cover";
import { formatDateFa, toFaDigits } from "@/lib/utils";
import type { Post, Category } from "@prisma/client";

type PostWithCategory = Post & { category?: Category | null };

export function PostCard({ post }: { post: PostWithCategory }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/9] overflow-hidden"
      >
        <ArticleCover
          seed={post.slug}
          categorySlug={post.category?.slug}
          cover={post.cover}
          alt={post.title}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {post.category && (
          <span className="absolute start-4 top-4 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            {post.category.name}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-3 text-xs text-muted-foreground">
          {post.publishedAt && <time>{formatDateFa(post.publishedAt)}</time>}
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {toFaDigits(post.readingTime)} دقیقه
          </span>
        </div>

        <h3 className="mb-2 text-lg font-bold leading-8">
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors group-hover:text-primary"
          >
            {post.title}
          </Link>
        </h3>
        <p className="mb-5 flex-1 text-sm leading-7 text-muted-foreground line-clamp-2">
          {post.excerpt}
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
        >
          ادامه‌ی مطلب
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
