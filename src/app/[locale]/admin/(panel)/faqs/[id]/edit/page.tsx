import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminHeader, AdminCard } from "@/components/admin/ui";
import { updateFaq } from "@/lib/actions/faqs";

const field =
  "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-primary";
const label = "mb-2 block text-sm font-medium";

export default async function EditFaqPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const faq = await prisma.faq.findUnique({ where: { id } });
  if (!faq) notFound();

  return (
    <>
      <AdminHeader title="ویرایش سؤال" />
      <AdminCard className="p-6 md:p-8">
        <form action={updateFaq.bind(null, id)} className="space-y-5">
          <div>
            <label className={label} htmlFor="question">سؤال</label>
            <input id="question" name="question" defaultValue={faq.question} className={field} />
          </div>
          <div>
            <label className={label} htmlFor="answer">پاسخ</label>
            <textarea id="answer" name="answer" rows={4} defaultValue={faq.answer}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none focus:border-primary" />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className={label} htmlFor="category">دسته</label>
              <input id="category" name="category" dir="ltr" defaultValue={faq.category} className={`${field} w-48 text-start`} />
            </div>
            <div>
              <label className={label} htmlFor="order">ترتیب</label>
              <input id="order" name="order" type="number" defaultValue={faq.order} className={`${field} w-32`} />
            </div>
            <label className="mt-7 flex items-center gap-2 text-sm">
              <input type="checkbox" name="published" defaultChecked={faq.published} className="h-4 w-4 accent-[var(--primary)]" />
              منتشرشده
            </label>
          </div>
          <div className="flex gap-3 border-t border-border pt-6">
            <button type="submit" className="inline-flex h-11 items-center rounded-xl gradient-brand px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
              ذخیره
            </button>
            <Link href="/admin/faqs" className="inline-flex h-11 items-center rounded-xl border border-border px-6 text-sm font-medium transition-colors hover:bg-muted">
              انصراف
            </Link>
          </div>
        </form>
      </AdminCard>
    </>
  );
}
