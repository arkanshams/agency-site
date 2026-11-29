import Link from "next/link";
import type { Testimonial } from "@prisma/client";
import { AdminCard } from "./ui";

const field =
  "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-primary";
const label = "mb-2 block text-sm font-medium";

export function TestimonialForm({
  action,
  testimonial,
}: {
  action: (formData: FormData) => void | Promise<void>;
  testimonial?: Testimonial;
}) {
  return (
    <AdminCard className="p-6 md:p-8">
      <form action={action} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={label} htmlFor="clientName">
              نام مشتری <span className="text-danger">*</span>
            </label>
            <input
              id="clientName"
              name="clientName"
              required
              defaultValue={testimonial?.clientName}
              className={field}
            />
          </div>
          <div>
            <label className={label} htmlFor="company">
              شرکت / کسب‌وکار
            </label>
            <input
              id="company"
              name="company"
              defaultValue={testimonial?.company ?? ""}
              className={field}
            />
          </div>
          <div>
            <label className={label} htmlFor="projectName">
              نام پروژه
            </label>
            <input
              id="projectName"
              name="projectName"
              defaultValue={testimonial?.projectName ?? ""}
              className={field}
            />
          </div>
          <div>
            <label className={label} htmlFor="website">
              وب‌سایت
            </label>
            <input
              id="website"
              name="website"
              dir="ltr"
              defaultValue={testimonial?.website ?? ""}
              className={`${field} text-start`}
            />
          </div>
          <div>
            <label className={label} htmlFor="rating">
              امتیاز
            </label>
            <select
              id="rating"
              name="rating"
              defaultValue={testimonial?.rating ?? 5}
              className={field}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} ستاره
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={label} htmlFor="order">
              ترتیب نمایش
            </label>
            <input
              id="order"
              name="order"
              type="number"
              defaultValue={testimonial?.order ?? 0}
              className={field}
            />
          </div>
        </div>

        <div>
          <label className={label} htmlFor="review">
            متن نظر <span className="text-danger">*</span>
          </label>
          <textarea
            id="review"
            name="review"
            required
            rows={5}
            defaultValue={testimonial?.review}
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none transition-colors focus:border-primary"
          />
        </div>

        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={testimonial?.featured ?? false}
              className="h-4 w-4 accent-[var(--primary)]"
            />
            نمایش ویژه (منتخب)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="approved"
              defaultChecked={testimonial?.approved ?? true}
              className="h-4 w-4 accent-[var(--primary)]"
            />
            تأییدشده
          </label>
        </div>

        <div className="flex gap-3 border-t border-border pt-6">
          <button
            type="submit"
            className="inline-flex h-11 items-center rounded-xl gradient-brand px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            ذخیره
          </button>
          <Link
            href="/admin/testimonials"
            className="inline-flex h-11 items-center rounded-xl border border-border px-6 text-sm font-medium transition-colors hover:bg-muted"
          >
            انصراف
          </Link>
        </div>
      </form>
    </AdminCard>
  );
}
