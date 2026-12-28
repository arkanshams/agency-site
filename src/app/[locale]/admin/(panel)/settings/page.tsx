import { getHero, getStats, getContact, getContentMode } from "@/lib/settings";
import { AdminHeader, AdminCard } from "@/components/admin/ui";
import { updateSettings } from "@/lib/actions/settings";

export const dynamic = "force-dynamic";

const field =
  "h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none transition-colors focus:border-primary";
const label = "mb-2 block text-sm font-medium";

export default async function SettingsPage() {
  const [hero, stats, contact, content] = await Promise.all([
    getHero(),
    getStats(),
    getContact(),
    getContentMode(),
  ]);

  return (
    <>
      <AdminHeader
        title="تنظیمات سایت"
        description="مدیریت بخش هیرو، آمار و اطلاعات تماس — تغییرات بلافاصله در سایت اعمال می‌شود."
      />

      <form action={updateSettings} className="space-y-6">
        {/* Content mode */}
        <AdminCard className="space-y-3 p-6">
          <h2 className="font-bold">حالت محتوا</h2>
          <label className="flex items-start gap-3 text-sm leading-7">
            <input
              type="checkbox"
              name="content_placeholder"
              defaultChecked={content.placeholder}
              className="mt-1.5 h-4 w-4 accent-[var(--primary)]"
            />
            <span>
              محتوای نمونه فعال است — آمار، نظرات مشتریان و نتایج نمونه‌کارها در سایت با برچسب
              «نمونه» نمایش داده می‌شوند. پس از وارد کردن اطلاعات واقعی، این گزینه را خاموش کنید.
            </span>
          </label>
        </AdminCard>

        {/* Hero */}
        <AdminCard className="space-y-5 p-6">
          <h2 className="font-bold">بخش هیرو (صفحه‌ی اصلی)</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={label}>نشان (Badge)</label>
              <input name="hero_badge" defaultValue={hero.badge} className={field} />
            </div>
            <div>
              <label className={label}>بخش تأکیدشده (Highlight)</label>
              <input name="hero_highlight" defaultValue={hero.highlight} className={field} />
            </div>
          </div>
          <div>
            <label className={label}>تیتر اصلی</label>
            <input name="hero_title" defaultValue={hero.title} className={field} />
          </div>
          <div>
            <label className={label}>زیرعنوان</label>
            <textarea name="hero_subtitle" rows={2} defaultValue={hero.subtitle}
              className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm leading-7 outline-none focus:border-primary" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={label}>دکمه‌ی اصلی — متن</label>
              <input name="hero_primary_label" defaultValue={hero.primaryCta.label} className={field} />
            </div>
            <div>
              <label className={label}>دکمه‌ی اصلی — لینک</label>
              <input name="hero_primary_href" dir="ltr" defaultValue={hero.primaryCta.href} className={`${field} text-start`} />
            </div>
            <div>
              <label className={label}>دکمه‌ی دوم — متن</label>
              <input name="hero_secondary_label" defaultValue={hero.secondaryCta.label} className={field} />
            </div>
            <div>
              <label className={label}>دکمه‌ی دوم — لینک</label>
              <input name="hero_secondary_href" dir="ltr" defaultValue={hero.secondaryCta.href} className={`${field} text-start`} />
            </div>
          </div>
        </AdminCard>

        {/* Stats */}
        <AdminCard className="space-y-5 p-6">
          <h2 className="font-bold">آمار</h2>
          <p className="text-sm leading-7 text-muted-foreground">
            این عددها با عنوان «کارنامه‌ی من در پارس‌کدرز» نمایش داده می‌شوند؛ آن‌ها را مطابق
            پروفایل‌تان نگه دارید. هر کدام را صفر بگذارید، در سایت نشان داده نمی‌شود.
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className={label}>پروژه‌ها</label>
              <input name="stats_projects" type="number" defaultValue={stats.projects} className={field} />
            </div>
            <div>
              <label className={label}>مشتریان</label>
              <input name="stats_clients" type="number" defaultValue={stats.clients} className={field} />
            </div>
            <div>
              <label className={label}>سال عضویت</label>
              <input name="stats_experience" type="number" defaultValue={stats.experienceYears} className={field} />
            </div>
            <div>
              <label className={label}>پروژه‌ی موفق (٪)</label>
              <input name="stats_satisfaction" type="number" defaultValue={stats.satisfaction} className={field} />
            </div>
            <div>
              <label className={label}>امتیاز از ۱۰</label>
              <input name="stats_rating" type="number" step="0.01" min="0" max="10" defaultValue={stats.rating} className={field} />
            </div>
          </div>
        </AdminCard>

        {/* Contact */}
        <AdminCard className="space-y-5 p-6">
          <h2 className="font-bold">اطلاعات تماس</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={label}>ایمیل</label>
              <input name="contact_email" dir="ltr" defaultValue={contact.email} className={`${field} text-start`} />
            </div>
            <div>
              <label className={label}>تلفن (بین‌المللی)</label>
              <input name="contact_phone" dir="ltr" defaultValue={contact.phone} className={`${field} text-start`} />
            </div>
            <div>
              <label className={label}>تلفن (نمایشی)</label>
              <input name="contact_phoneDisplay" defaultValue={contact.phoneDisplay} className={field} />
            </div>
            <div>
              <label className={label}>تلگرام</label>
              <input name="contact_telegram" dir="ltr" defaultValue={contact.telegram} className={`${field} text-start`} />
            </div>
            <div>
              <label className={label}>واتساپ</label>
              <input name="contact_whatsapp" dir="ltr" defaultValue={contact.whatsapp} className={`${field} text-start`} />
            </div>
            <div>
              <label className={label}>ساعات کاری</label>
              <input name="contact_hours" defaultValue={contact.hours} className={field} />
            </div>
            <div className="sm:col-span-2">
              <label className={label}>موقعیت</label>
              <input name="contact_location" defaultValue={contact.location} className={field} />
            </div>
          </div>
        </AdminCard>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex h-12 items-center rounded-xl gradient-brand px-8 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
          >
            ذخیره‌ی تنظیمات
          </button>
        </div>
      </form>
    </>
  );
}
