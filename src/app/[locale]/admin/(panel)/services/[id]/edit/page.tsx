import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminHeader, AdminCard } from "@/components/admin/ui";
import { MarkdownEditor } from "@/components/admin/markdown-editor";
import { updateService } from "@/lib/actions/services";

const field =
  "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-primary";
const label = "mb-2 block text-sm font-medium";
const jsonArea =
  "w-full rounded-xl border border-input bg-background px-4 py-3 font-mono text-xs leading-6 outline-none transition-colors focus:border-primary";

function pretty(json: string) {
  try {
    return JSON.stringify(JSON.parse(json), null, 2);
  } catch {
    return json;
  }
}

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) notFound();

  return (
    <>
      <AdminHeader title="ویرایش خدمت" description={service.title} />

      <form action={updateService.bind(null, id)} className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <AdminCard className="space-y-5 p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="title">عنوان</label>
                <input id="title" name="title" defaultValue={service.title} className={field} />
              </div>
              <div>
                <label className={label} htmlFor="icon">آیکن (Lucide)</label>
                <input id="icon" name="icon" dir="ltr" defaultValue={service.icon} className={`${field} text-start`} />
              </div>
            </div>
            <div>
              <label className={label} htmlFor="shortDesc">توضیح کوتاه</label>
              <textarea id="shortDesc" name="shortDesc" rows={2} defaultValue={service.shortDesc}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none focus:border-primary" />
            </div>
            <div>
              <label className={label} htmlFor="heroTitle">تیتر اصلی (H1)</label>
              <input id="heroTitle" name="heroTitle" defaultValue={service.heroTitle} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="heroSubtitle">زیرعنوان</label>
              <textarea id="heroSubtitle" name="heroSubtitle" rows={2} defaultValue={service.heroSubtitle}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none focus:border-primary" />
            </div>
            <div>
              <label className={label}>معرفی (Markdown)</label>
              <MarkdownEditor name="overview" defaultValue={service.overview} rows={10} />
            </div>
          </AdminCard>

          <AdminCard className="space-y-5 p-6">
            <h3 className="font-bold">محتوای ساختاریافته (JSON)</h3>
            <div>
              <label className={label} htmlFor="benefits">مزایا</label>
              <textarea id="benefits" name="benefits" rows={6} defaultValue={pretty(service.benefits)} className={jsonArea} dir="ltr" />
            </div>
            <div>
              <label className={label} htmlFor="features">امکانات</label>
              <textarea id="features" name="features" rows={5} defaultValue={pretty(service.features)} className={jsonArea} dir="ltr" />
            </div>
            <div>
              <label className={label} htmlFor="process">فرایند</label>
              <textarea id="process" name="process" rows={5} defaultValue={pretty(service.process)} className={jsonArea} dir="ltr" />
            </div>
            <div>
              <label className={label} htmlFor="faqs">سؤالات متداول</label>
              <textarea id="faqs" name="faqs" rows={5} defaultValue={pretty(service.faqs)} className={jsonArea} dir="ltr" />
            </div>
          </AdminCard>
        </div>

        <div className="space-y-6">
          <AdminCard className="space-y-4 p-6">
            <h3 className="font-bold">انتشار</h3>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="published" defaultChecked={service.published} className="h-4 w-4 accent-[var(--primary)]" />
              منتشرشده
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="featured" defaultChecked={service.featured} className="h-4 w-4 accent-[var(--primary)]" />
              نمایش در صفحه‌ی اصلی
            </label>
            <div>
              <label className={label} htmlFor="order">ترتیب</label>
              <input id="order" name="order" type="number" defaultValue={service.order} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="accent">رنگ تأکید</label>
              <input id="accent" name="accent" dir="ltr" defaultValue={service.accent} className={`${field} text-start`} />
            </div>
            <div className="flex gap-3 border-t border-border pt-4">
              <button type="submit" className="inline-flex h-11 flex-1 items-center justify-center rounded-xl gradient-brand px-4 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
                ذخیره
              </button>
              <Link href="/admin/services" className="inline-flex h-11 items-center rounded-xl border border-border px-4 text-sm font-medium transition-colors hover:bg-muted">
                انصراف
              </Link>
            </div>
          </AdminCard>

          <AdminCard className="space-y-4 p-6">
            <h3 className="font-bold">سئو</h3>
            <div>
              <label className={label} htmlFor="metaTitle">عنوان متا</label>
              <input id="metaTitle" name="metaTitle" defaultValue={service.metaTitle ?? ""} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="metaDesc">توضیحات متا</label>
              <textarea id="metaDesc" name="metaDesc" rows={3} defaultValue={service.metaDesc ?? ""}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none focus:border-primary" />
            </div>
          </AdminCard>
        </div>
      </form>
    </>
  );
}
