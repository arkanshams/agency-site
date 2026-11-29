import Link from "next/link";
import type { Project } from "@prisma/client";
import { AdminCard } from "./ui";
import { MarkdownEditor } from "./markdown-editor";
import { projectCategories } from "../../../prisma/data/projects";

const field =
  "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-primary";
const label = "mb-2 block text-sm font-medium";
const jsonArea =
  "w-full rounded-xl border border-input bg-background px-4 py-3 font-mono text-xs leading-6 outline-none transition-colors focus:border-primary";

function pretty(json?: string | null) {
  if (!json) return "";
  try {
    return JSON.stringify(JSON.parse(json), null, 2);
  } catch {
    return json;
  }
}

export function ProjectForm({
  action,
  project,
}: {
  action: (formData: FormData) => void | Promise<void>;
  project?: Project;
}) {
  const cats = projectCategories.filter((c) => c.key !== "all");

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        <AdminCard className="space-y-5 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={label} htmlFor="title">
                عنوان پروژه <span className="text-danger">*</span>
              </label>
              <input id="title" name="title" required defaultValue={project?.title} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="slug">نامک (اسلاگ)</label>
              <input id="slug" name="slug" dir="ltr" placeholder="خودکار ساخته می‌شود" defaultValue={project?.slug} className={`${field} text-start`} />
            </div>
          </div>
          <div>
            <label className={label} htmlFor="summary">
              خلاصه <span className="text-danger">*</span>
            </label>
            <textarea id="summary" name="summary" required rows={2} defaultValue={project?.summary}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none focus:border-primary" />
          </div>
          <div>
            <label className={label}>چالش (Markdown)</label>
            <MarkdownEditor name="problem" defaultValue={project?.problem ?? ""} rows={7} />
          </div>
          <div>
            <label className={label}>راهکار (Markdown)</label>
            <MarkdownEditor name="solution" defaultValue={project?.solution ?? ""} rows={7} />
          </div>
        </AdminCard>

        <AdminCard className="space-y-5 p-6">
          <h3 className="font-bold">محتوای ساختاریافته (JSON)</h3>
          <div>
            <label className={label} htmlFor="features">امکانات — آرایه‌ی متن</label>
            <textarea id="features" name="features" rows={4} dir="ltr" placeholder='["امکان اول","امکان دوم"]' defaultValue={pretty(project?.features)} className={jsonArea} />
          </div>
          <div>
            <label className={label} htmlFor="results">نتایج — [{"{ value, label }"}]</label>
            <textarea id="results" name="results" rows={4} dir="ltr" placeholder='[{"value":"۲x","label":"افزایش فروش"}]' defaultValue={pretty(project?.results)} className={jsonArea} />
          </div>
          <div>
            <label className={label} htmlFor="gallery">گالری — آرایه‌ی کلید گرادیان</label>
            <textarea id="gallery" name="gallery" rows={3} dir="ltr" placeholder='["img-1","img-2"]' defaultValue={pretty(project?.gallery)} className={jsonArea} />
          </div>
        </AdminCard>
      </div>

      <div className="space-y-6">
        <AdminCard className="space-y-4 p-6">
          <h3 className="font-bold">انتشار</h3>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="published" defaultChecked={project?.published ?? true} className="h-4 w-4 accent-[var(--primary)]" />
            منتشرشده
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" name="featured" defaultChecked={project?.featured ?? false} className="h-4 w-4 accent-[var(--primary)]" />
            نمایش ویژه (صفحه‌ی اصلی)
          </label>
          <div>
            <label className={label} htmlFor="category">دسته‌بندی</label>
            <select id="category" name="category" defaultValue={project?.category ?? "web"} className={field}>
              {cats.map((c) => (
                <option key={c.key} value={c.key}>{c.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="order">ترتیب</label>
            <input id="order" name="order" type="number" defaultValue={project?.order ?? 0} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="cover">کلید کاور (اختیاری)</label>
            <input id="cover" name="cover" dir="ltr" defaultValue={project?.cover ?? ""} className={`${field} text-start`} />
          </div>
          <div className="flex gap-3 border-t border-border pt-4">
            <button type="submit" className="inline-flex h-11 flex-1 items-center justify-center rounded-xl gradient-brand px-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
              ذخیره
            </button>
            <Link href="/admin/projects" className="inline-flex h-11 items-center rounded-xl border border-border px-4 text-sm font-medium transition-colors hover:bg-muted">
              انصراف
            </Link>
          </div>
        </AdminCard>

        <AdminCard className="space-y-4 p-6">
          <h3 className="font-bold">مشتری</h3>
          <div>
            <label className={label} htmlFor="clientName">نام مشتری</label>
            <input id="clientName" name="clientName" defaultValue={project?.clientName ?? ""} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="clientCompany">شرکت مشتری</label>
            <input id="clientCompany" name="clientCompany" defaultValue={project?.clientCompany ?? ""} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="clientQuote">نقل‌قول مشتری</label>
            <textarea id="clientQuote" name="clientQuote" rows={3} defaultValue={project?.clientQuote ?? ""}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none focus:border-primary" />
          </div>
        </AdminCard>
      </div>
    </form>
  );
}
