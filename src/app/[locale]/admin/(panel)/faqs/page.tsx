import Link from "next/link";
import { Pencil, Trash2, Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { toFaDigits } from "@/lib/utils";
import { AdminHeader, AdminCard, EmptyState } from "@/components/admin/ui";
import { createFaq, deleteFaq } from "@/lib/actions/faqs";

export const dynamic = "force-dynamic";

const field =
  "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-primary";

export default async function AdminFaqsPage() {
  const faqs = await prisma.faq.findMany({ orderBy: { order: "asc" } });

  return (
    <>
      <AdminHeader title="سؤالات متداول" description="مدیریت پرسش‌های متداول صفحه‌ی اصلی." />

      {/* Create */}
      <AdminCard className="mb-6 p-6">
        <h2 className="mb-4 font-bold">افزودن سؤال جدید</h2>
        <form action={createFaq} className="space-y-4">
          <input name="question" required placeholder="سؤال" className={field} />
          <textarea
            name="answer"
            required
            rows={3}
            placeholder="پاسخ"
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none focus:border-primary"
          />
          <div className="flex flex-wrap items-center gap-3">
            <input name="category" placeholder="دسته (مثلاً general)" defaultValue="general" className={`${field} sm:w-48`} dir="ltr" />
            <input name="order" type="number" placeholder="ترتیب" defaultValue={0} className={`${field} sm:w-32`} />
            <button
              type="submit"
              className="inline-flex h-11 items-center gap-2 rounded-xl gradient-brand px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Plus className="h-4 w-4" />
              افزودن
            </button>
          </div>
        </form>
      </AdminCard>

      {faqs.length === 0 ? (
        <EmptyState title="هنوز سؤالی ثبت نشده" />
      ) : (
        <AdminCard>
          <ul className="divide-y divide-border">
            {faqs.map((f) => (
              <li key={f.id} className="flex items-start gap-4 p-5">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-muted text-xs font-bold text-primary">
                  {toFaDigits(f.order)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{f.question}</p>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {f.answer}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <Link
                    href={`/admin/faqs/${f.id}/edit`}
                    className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                    title="ویرایش"
                  >
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <form action={deleteFaq.bind(null, f.id)}>
                    <button
                      title="حذف"
                      className="grid h-9 w-9 place-items-center rounded-lg text-danger transition-colors hover:bg-danger/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </AdminCard>
      )}
    </>
  );
}
