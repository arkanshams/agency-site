import Link from "next/link";
import type { Category, Post, Tag } from "@prisma/client";
import { AdminCard } from "./ui";
import { MarkdownEditor } from "./markdown-editor";

const field =
  "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-primary";
const label = "mb-2 block text-sm font-medium";

type PostWithTags = Post & { tags: Tag[] };

export function PostForm({
  action,
  post,
  categories,
  tags,
}: {
  action: (formData: FormData) => void | Promise<void>;
  post?: PostWithTags;
  categories: Category[];
  tags: Tag[];
}) {
  const selectedTagIds = new Set(post?.tags.map((t) => t.id) ?? []);

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-3">
      {/* Main */}
      <div className="space-y-6 lg:col-span-2">
        <AdminCard className="space-y-5 p-6">
          <div>
            <label className={label} htmlFor="title">
              عنوان مقاله <span className="text-danger">*</span>
            </label>
            <input id="title" name="title" required defaultValue={post?.title} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="slug">
              نامک (اسلاگ)
            </label>
            <input
              id="slug"
              name="slug"
              dir="ltr"
              placeholder="در صورت خالی‌بودن، خودکار ساخته می‌شود"
              defaultValue={post?.slug}
              className={`${field} text-start`}
            />
          </div>
          <div>
            <label className={label} htmlFor="excerpt">
              خلاصه <span className="text-danger">*</span>
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              required
              rows={2}
              defaultValue={post?.excerpt}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none transition-colors focus:border-primary"
            />
          </div>
          <div>
            <label className={label}>
              محتوا <span className="text-danger">*</span>
            </label>
            <MarkdownEditor name="content" defaultValue={post?.content ?? ""} />
          </div>
        </AdminCard>

        {/* SEO */}
        <AdminCard className="space-y-5 p-6">
          <h3 className="font-bold">سئو</h3>
          <div>
            <label className={label} htmlFor="metaTitle">
              عنوان متا (SEO Title)
            </label>
            <input id="metaTitle" name="metaTitle" defaultValue={post?.metaTitle ?? ""} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="metaDesc">
              توضیحات متا (SEO Description)
            </label>
            <textarea
              id="metaDesc"
              name="metaDesc"
              rows={2}
              defaultValue={post?.metaDesc ?? ""}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none transition-colors focus:border-primary"
            />
          </div>
        </AdminCard>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        <AdminCard className="space-y-4 p-6">
          <h3 className="font-bold">انتشار</h3>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="published"
              defaultChecked={post?.published ?? false}
              className="h-4 w-4 accent-[var(--primary)]"
            />
            منتشرشده
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={post?.featured ?? false}
              className="h-4 w-4 accent-[var(--primary)]"
            />
            مقاله‌ی ویژه
          </label>
          <div className="flex gap-3 border-t border-border pt-4">
            <button
              type="submit"
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl gradient-brand px-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              ذخیره
            </button>
            <Link
              href="/admin/posts"
              className="inline-flex h-11 items-center rounded-xl border border-border px-4 text-sm font-medium transition-colors hover:bg-muted"
            >
              انصراف
            </Link>
          </div>
        </AdminCard>

        <AdminCard className="space-y-4 p-6">
          <h3 className="font-bold">دسته‌بندی</h3>
          <select name="categoryId" defaultValue={post?.categoryId ?? ""} className={field}>
            <option value="">بدون دسته‌بندی</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </AdminCard>

        <AdminCard className="space-y-3 p-6">
          <h3 className="font-bold">برچسب‌ها</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <label
                key={t.id}
                className="flex cursor-pointer items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary-soft has-[:checked]:text-primary"
              >
                <input
                  type="checkbox"
                  name="tags"
                  value={t.id}
                  defaultChecked={selectedTagIds.has(t.id)}
                  className="hidden"
                />
                {t.name}
              </label>
            ))}
          </div>
        </AdminCard>

        <AdminCard className="space-y-4 p-6">
          <h3 className="font-bold">تصویر شاخص</h3>
          <label className={label} htmlFor="cover">
            کلید گرادیان (اختیاری)
          </label>
          <input
            id="cover"
            name="cover"
            dir="ltr"
            placeholder="مثلاً post-ai"
            defaultValue={post?.cover ?? ""}
            className={`${field} text-start`}
          />
          <p className="text-xs text-muted-foreground">
            کاور به‌صورت گرادیان از این کلید ساخته می‌شود.
          </p>
        </AdminCard>
      </div>
    </form>
  );
}
