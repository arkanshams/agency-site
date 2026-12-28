import Link from "next/link";
import { Star, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getSyncStatus } from "@/lib/reviews/sync";
import { isImportedReview } from "@/lib/reviews/source";
import { truncate, cn, toFaDigits } from "@/lib/utils";
import { AdminHeader, AdminCard, EmptyState } from "@/components/admin/ui";
import { SyncReviewsButton } from "@/components/admin/sync-reviews-button";
import { Avatar } from "@/components/ui/avatar";
import {
  deleteTestimonial,
  syncTestimonials,
  toggleTestimonialFeatured,
  toggleTestimonialHidden,
} from "@/lib/actions/testimonials";

export const dynamic = "force-dynamic";

const syncTime = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Asia/Tehran",
});

export default async function AdminTestimonialsPage() {
  const [testimonials, sync] = await Promise.all([
    prisma.testimonial.findMany({ orderBy: [{ order: "asc" }, { createdAt: "desc" }] }),
    getSyncStatus(),
  ]);

  return (
    <>
      <AdminHeader
        title="نظرات مشتریان"
        description="مدیریت نظرات نمایش‌داده‌شده در سایت."
        action={{ label: "افزودن نظر", href: "/admin/testimonials/new" }}
      />

      <AdminCard className="mb-6 flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center">
        <div className="text-sm">
          <div className="font-semibold">نظرهای پارس‌کدرز</div>
          <p className={cn("mt-1", sync && !sync.ok ? "text-danger" : "text-muted-foreground")}>
            {!sync
              ? "هنوز نظری دریافت نشده است."
              : `آخرین بررسی: ${syncTime.format(new Date(sync.at))} — ${
                  sync.ok
                    ? sync.added
                      ? `${toFaDigits(sync.added)} نظر جدید اضافه شد.`
                      : "نظر جدیدی نبود."
                    : sync.error
                }`}
          </p>
        </div>
        <form action={syncTestimonials}>
          <SyncReviewsButton />
        </form>
      </AdminCard>

      {testimonials.length === 0 ? (
        <EmptyState
          title="هنوز نظری ثبت نشده"
          description="اولین نظر مشتری را اضافه کنید."
          action={{ label: "افزودن نظر", href: "/admin/testimonials/new" }}
        />
      ) : (
        <AdminCard>
          <ul className="divide-y divide-border">
            {testimonials.map((t) => (
              <li key={t.id} className="flex items-start gap-4 p-4">
                <Avatar name={t.clientName} src={t.avatar} size={44} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold">{t.clientName}</span>
                    {t.company && (
                      <span className="text-xs text-muted-foreground">
                        · {t.company}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-0.5 text-star" dir="ltr">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-star" />
                      ))}
                    </span>
                    {isImportedReview(t) && (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                        پارس‌کدرز
                      </span>
                    )}
                    {t.featured && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                        ویژه
                      </span>
                    )}
                    {t.hidden && (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                        مخفی
                      </span>
                    )}
                  </div>
                  {t.projectName && (
                    <p className="mt-1 text-xs text-foreground/80">{truncate(t.projectName, 100)}</p>
                  )}
                  <p className="mt-1 text-sm text-muted-foreground">
                    {truncate(t.review, 90)}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <form action={toggleTestimonialFeatured.bind(null, t.id)}>
                    <button
                      title="نمایش ویژه"
                      className={cn(
                        "grid h-9 w-9 place-items-center rounded-lg transition-colors hover:bg-muted",
                        t.featured ? "text-primary" : "text-muted-foreground"
                      )}
                    >
                      <Star className={cn("h-4 w-4", t.featured && "fill-primary")} />
                    </button>
                  </form>
                  <form action={toggleTestimonialHidden.bind(null, t.id)}>
                    <button
                      title={t.hidden ? "نمایش" : "مخفی‌کردن"}
                      className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                    >
                      {t.hidden ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </form>
                  <Link
                    href={`/admin/testimonials/${t.id}/edit`}
                    className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
                    title="ویرایش"
                  >
                    <Pencil className="h-4 w-4" />
                  </Link>
                  <form action={deleteTestimonial.bind(null, t.id)}>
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
