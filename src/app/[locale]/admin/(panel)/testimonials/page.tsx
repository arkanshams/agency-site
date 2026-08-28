import Link from "next/link";
import { Star, Pencil, Trash2, Eye, EyeOff } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { toFaDigits, truncate, cn } from "@/lib/utils";
import { AdminHeader, AdminCard, EmptyState } from "@/components/admin/ui";
import { Avatar } from "@/components/ui/avatar";
import {
  deleteTestimonial,
  toggleTestimonialFeatured,
  toggleTestimonialHidden,
} from "@/lib/actions/testimonials";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <>
      <AdminHeader
        title="نظرات مشتریان"
        description="مدیریت نظرات نمایش‌داده‌شده در سایت."
        action={{ label: "افزودن نظر", href: "/admin/testimonials/new" }}
      />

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
