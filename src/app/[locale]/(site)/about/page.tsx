import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  Check,
  Code2,
  ExternalLink,
  Handshake,
  Lightbulb,
} from "lucide-react";
import { getStats } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";
import { trackRecordRows } from "@/lib/track-record";
import { toFaDigits } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { PageHeader } from "@/components/site/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";
import { CTA } from "@/components/site/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { personSchema, breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "درباره من — برنامه‌نویس سایت، ربات و نرم‌افزار",
  description:
    "ارکان شمس، برنامه‌نویس سایت، ربات تلگرام و نرم‌افزار سفارشی. سابقه‌ی کار، روش همکاری و نمونه‌ی پروژه‌هایی که ساخته‌ام.",
  path: "/about",
});

const values = [
  {
    icon: Handshake,
    title: "صداقت",
    description: "اگر کاری به‌صرفه نباشد، می‌گویم؛ حتی اگر پروژه کوچک‌تر شود.",
  },
  {
    icon: Lightbulb,
    title: "سادگی",
    description: "راه ساده‌ای که مشکل را حل کند، از راه پیچیده بهتر است.",
  },
  {
    icon: CalendarCheck,
    title: "برنامه‌ی روشن",
    description: "زمان تحویل پیش از شروع مشخص است و در طول کار از پیشرفت خبر دارید.",
  },
  {
    icon: Code2,
    title: "کد مرتب",
    description: "طوری می‌نویسم که بعدها هر برنامه‌نویسی بتواند کار را ادامه دهد.",
  },
];

// Work the owner lists on their own public Parscoders profile and portfolio.
// Add only things that were really built.
const built = [
  "ربات صرافی ارز دیجیتال در تلگرام",
  "سیستم معاملات طلای آب‌شده",
  "سایت تولید تصویر و ویدیو با هوش مصنوعی",
  "سیستم نوبت‌دهی پزشکی",
  "فروشگاه اینترنتی",
  "سایت فروش بلیت کنسرت",
  "سایت خدمات حقوقی",
  "جمع‌آوری خودکار اخبار",
  "دریافت لحظه‌ای قیمت ارز، طلا و نقره",
];

export default async function AboutPage() {
  const [stats, t] = await Promise.all([getStats(), getTranslations("hero")]);
  const rows = trackRecordRows(stats, t);

  return (
    <>
      <JsonLd data={[personSchema(), breadcrumbSchema([{ name: "درباره من", url: "/about" }])]} />
      <PageHeader
        eyebrow="درباره من"
        title={`سلام، من ${siteConfig.brand} هستم`}
        description="سایت، ربات تلگرام و نرم‌افزار سفارشی می‌سازم. از صحبت اول تا راه‌اندازی و پشتیبانی، خودم پای کار هستم."
        breadcrumbs={[{ name: "درباره من", href: "/about" }]}
      />

      {/* Intro */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-2xl font-bold md:text-3xl">چطور کار می‌کنم</h2>
            <div className="prose-content mt-5 max-w-none">
              <p>
                علوم کامپیوتر خوانده‌ام
                {stats.projects > 0 && stats.experienceYears > 0
                  ? ` و ${toFaDigits(stats.experienceYears)} سال است که عضو پارس‌کدرز هستم. تا امروز ${toFaDigits(stats.projects)} پروژه را آنجا انجام داده‌ام`
                  : ""}
                .
              </p>
              <p>
                کار را با چند سؤال شروع می‌کنم: چه کسی قرار است از آن استفاده کند، کدام
                کار بیشتر وقت می‌گیرد و چه چیزی واقعاً لازم است. بعد ساده‌ترین راهی را
                پیشنهاد می‌دهم که مشکل را حل کند.
              </p>
              <p>
                بعد از تحویل هم در دسترسم. چند نفر از کارفرماها برای پروژه‌های بعدی‌شان
                دوباره سراغم آمده‌اند.
              </p>
            </div>
            <Link
              href="/testimonials"
              className="mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              نظر کارفرماها را بخوانید
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Reveal>

          {rows.length > 0 && (
            <Reveal delay={1} className="lg:col-span-5">
              <h2 className="mb-4 text-base font-bold">{t("ledger.title")}</h2>
              <div className="grid grid-cols-2 gap-4">
                {rows.map((row) => (
                  <div
                    key={row.key}
                    className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft"
                  >
                    <div className="text-3xl font-black gradient-text">
                      <Counter value={row.value} suffix={row.suffix} />
                    </div>
                    <div className="mt-1 text-sm text-muted-foreground">{row.label}</div>
                  </div>
                ))}
              </div>
              <a
                href={siteConfig.parscodersUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                {t("ledger.verify")}
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </Reveal>
          )}
        </div>
      </Section>

      {/* What has been built */}
      <Section className="bg-surface">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="start"
              eyebrow="سابقه‌ی کار"
              title="چه چیزهایی ساخته‌ام"
              description="چند نمونه از کارهایی که تا امروز انجام داده‌ام."
            />
            <Link
              href="/portfolio"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              دیدن نمونه‌کارها با عکس و جزئیات
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
            {built.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm leading-7"
              >
                <Check className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <SectionHeading eyebrow="روش من" title="چیزهایی که برایم مهم است" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <Reveal key={v.title} delay={i % 4}>
                <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 font-bold">{v.title}</h3>
                  <p className="text-sm leading-7 text-muted-foreground">{v.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <CTA />
    </>
  );
}
