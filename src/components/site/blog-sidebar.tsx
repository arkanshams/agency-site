import { Link } from "@/i18n/navigation";
import { Flame, Hash } from "lucide-react";
import { getCategories, getPopularPosts, getTags } from "@/lib/queries";
import { toFaDigits } from "@/lib/utils";
import { BlogSearch } from "./blog-search";
import { NewsletterForm } from "./newsletter-form";

export async function BlogSidebar({ query }: { query?: string }) {
  const [categories, popular, tags] = await Promise.all([
    getCategories(),
    getPopularPosts(5),
    getTags(),
  ]);

  return (
    <aside className="space-y-8">
      <BlogSearch initial={query} />

      {/* Categories */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h3 className="mb-4 font-bold">دسته‌بندی‌ها</h3>
        <ul className="space-y-1">
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                href={`/blog/category/${c.slug}`}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <span>{c.name}</span>
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs">
                  {toFaDigits(c._count.posts)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular posts */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h3 className="mb-4 flex items-center gap-2 font-bold">
          <Flame className="h-4 w-4 text-primary" />
          پربازدیدترین‌ها
        </h3>
        <ul className="space-y-4">
          {popular.map((p, i) => (
            <li key={p.id}>
              <Link href={`/blog/${p.slug}`} className="group flex gap-3">
                <span className="text-lg font-black text-primary/30">
                  {toFaDigits(i + 1)}
                </span>
                <span className="text-sm font-medium leading-6 transition-colors group-hover:text-primary line-clamp-2">
                  {p.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <h3 className="mb-4 flex items-center gap-2 font-bold">
          <Hash className="h-4 w-4 text-primary" />
          برچسب‌ها
        </h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <Link
              key={t.id}
              href={`/blog/tag/${t.slug}`}
              className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              {t.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="rounded-2xl gradient-brand p-6 text-white shadow-soft">
        <h3 className="font-bold">خبرنامه</h3>
        <p className="mt-2 text-sm text-white/85">
          جدیدترین مقالات را در ایمیل خود دریافت کنید.
        </p>
        <div className="mt-4">
          <NewsletterForm />
        </div>
      </div>
    </aside>
  );
}
