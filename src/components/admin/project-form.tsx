"use client";

import { startTransition, useActionState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AlertCircle, Loader2 } from "lucide-react";
import type { Project } from "@prisma/client";
import type { ProjectFormState } from "@/lib/actions/projects";
import { AdminCard } from "./ui";
import { MarkdownEditor } from "./markdown-editor";
import { ImageField } from "./image-field";

const field =
  "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-primary";
const area =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none transition-colors focus:border-primary";
const label = "mb-2 block text-sm font-medium";
const help = "mt-1.5 text-xs leading-6 text-muted-foreground";

const noopSubscribe = () => () => {};

function parse<T>(json: string | null | undefined, fallback: T): T {
  try {
    return json ? (JSON.parse(json) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ProjectForm({
  action,
  project,
  categories,
}: {
  action: (state: ProjectFormState, formData: FormData) => Promise<ProjectFormState>;
  project?: Project;
  categories: { key: string; label: string }[];
}) {
  const [state, formAction, pending] = useActionState(action, {});
  // False during SSR and until hydration finishes. Saving before then would
  // fall back to a native GET submit (nothing saved, fields put in the URL).
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const features = parse<string[]>(project?.features, []).join("\n");
  const results = parse<{ value: string; label: string }[]>(project?.results, [])
    .map((r) => `${r.value} | ${r.label}`)
    .join("\n");
  const gallery = parse<string[]>(project?.gallery, []);

  return (
    <form
      method="post"
      // Submit via onSubmit rather than `action`: a form `action` makes React
      // reset every field after submitting, which would wipe the user's input
      // whenever the server returns a validation error.
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        startTransition(() => formAction(fd));
      }}
      className="grid gap-6 lg:grid-cols-3"
    >
      {state.error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm leading-7 text-danger lg:col-span-3"
        >
          <AlertCircle className="mt-1 h-4 w-4 shrink-0" />
          {state.error}
        </div>
      )}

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
              <label className={label} htmlFor="slug">نامک (آدرس صفحه)</label>
              <input id="slug" name="slug" dir="ltr" placeholder="خودکار ساخته می‌شود" defaultValue={project?.slug} className={`${field} text-start`} />
            </div>
          </div>
          <div>
            <label className={label} htmlFor="summary">
              خلاصه <span className="text-danger">*</span>
            </label>
            <textarea id="summary" name="summary" required rows={2} defaultValue={project?.summary} className={area} />
            <p className={help}>یکی دو جمله؛ روی کارت پروژه و بالای صفحه‌ی آن نمایش داده می‌شود.</p>
          </div>
          <div>
            <label className={label}>توضیحات پروژه</label>
            <MarkdownEditor name="description" defaultValue={project?.description ?? ""} rows={10} />
            <p className={help}>
              شرح کامل پروژه: مشتری کیست، پروژه چه کاری انجام می‌دهد، بخش‌ها و جزئیات آن. می‌توانید از تیتر،
              فهرست و لینک استفاده کنید. در صفحه‌ی پروژه زیر تصویر کاور نمایش داده می‌شود.
            </p>
          </div>
          <div>
            <label className={label}>مسئله‌ی مشتری (چالش)</label>
            <MarkdownEditor name="problem" defaultValue={project?.problem ?? ""} rows={7} />
            <p className={help}>مشتری قبل از این پروژه با چه مشکلی روبه‌رو بود؟</p>
          </div>
          <div>
            <label className={label}>راهکار</label>
            <MarkdownEditor name="solution" defaultValue={project?.solution ?? ""} rows={7} />
            <p className={help}>چه چیزی ساختید و چطور مشکل را حل کرد؟</p>
          </div>
        </AdminCard>

        <AdminCard className="space-y-5 p-6">
          <h3 className="font-bold">امکانات و نتایج</h3>
          <div>
            <label className={label} htmlFor="features">امکانات پیاده‌سازی‌شده</label>
            <textarea id="features" name="features" rows={5} defaultValue={features} className={area}
              placeholder={"پنل مدیریت سفارش‌ها\nاتصال به درگاه پرداخت\nگزارش فروش روزانه"} />
            <p className={help}>هر امکان را در یک خط بنویسید.</p>
          </div>
          <div>
            <label className={label} htmlFor="results">نتایج برای کسب‌وکار</label>
            <textarea id="results" name="results" rows={4} defaultValue={results} className={area}
              placeholder={"۲ برابر | افزایش فروش آنلاین\n٪۴۰ | کاهش تماس‌های تلفنی"} />
            <p className={help}>هر نتیجه در یک خط، به شکل «مقدار | توضیح». فقط نتایج واقعی و قابل‌دفاع را بنویسید.</p>
          </div>
        </AdminCard>

        <AdminCard className="space-y-4 p-6">
          <h3 className="font-bold">گالری تصاویر</h3>
          <ImageField name="gallery" multiple defaultValue={gallery} hint="اسکرین‌شات‌های پروژه — هر کدام حداکثر ۵ مگابایت" />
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
              {categories.map((c) => (
                <option key={c.key} value={c.key}>{c.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="order">ترتیب نمایش</label>
            <input id="order" name="order" type="number" defaultValue={project?.order ?? 0} className={field} />
          </div>
          <div className="flex gap-3 border-t border-border pt-4">
            <button
              type="submit"
              disabled={pending || !hydrated}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl gradient-brand px-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {pending && <Loader2 className="h-4 w-4 animate-spin" />}
              {!hydrated ? "در حال آماده‌سازی…" : pending ? "در حال ذخیره…" : "ذخیره"}
            </button>
            <Link href="/admin/projects" className="inline-flex h-11 items-center rounded-xl border border-border px-4 text-sm font-medium transition-colors hover:bg-muted">
              انصراف
            </Link>
          </div>
        </AdminCard>

        <AdminCard className="space-y-3 p-6">
          <h3 className="font-bold">تصویر کاور</h3>
          <ImageField name="cover" defaultValue={project?.cover} hint="تصویر اصلی کارت پروژه — نسبت ۱۶ به ۱۰ بهترین نتیجه را دارد" />
          <p className={help}>اگر تصویری نگذارید، یک طرح گرافیکی متناسب با دسته‌بندی نمایش داده می‌شود.</p>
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
            <label className={label} htmlFor="clientQuote">نظر مشتری</label>
            <textarea id="clientQuote" name="clientQuote" rows={3} defaultValue={project?.clientQuote ?? ""} className={area} />
            <p className={help}>فقط با اجازه‌ی مشتری منتشر کنید.</p>
          </div>
        </AdminCard>
      </div>
    </form>
  );
}
