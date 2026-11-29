import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import {
  ArrowLeft,
  Target,
  Eye,
  Heart,
  Handshake,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { getStats, getContentMode } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";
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
  title: "درباره من — همکار فنی کسب‌وکار شما",
  description:
    "ارکان شمس، مهندس نرم‌افزار با تمرکز بر حل مسائل واقعی کسب‌وکار. آشنایی با مأموریت، ارزش‌ها و روش کاری من.",
  path: "/about",
});

const values = [
  {
    icon: Target,
    title: "تمرکز بر نتیجه",
    description: "موفقیت من با رشد کسب‌وکار شما سنجیده می‌شود، نه با خطوط کد.",
  },
  {
    icon: Handshake,
    title: "صداقت و شفافیت",
    description: "اگر چیزی به‌صرفه نباشد، صادقانه می‌گویم؛ حتی اگر پروژه کوچک‌تر شود.",
  },
  {
    icon: Lightbulb,
    title: "ساده‌سازی",
    description: "بهترین راهکار، ساده‌ترین راهکاری است که مشکل شما را کامل حل کند.",
  },
  {
    icon: ShieldCheck,
    title: "کیفیت و پایداری",
    description: "کدی می‌نویسم که سریع، امن و در آینده قابل توسعه باشد.",
  },
];

const timeline = [
  {
    year: "۱۳۹۶",
    title: "شروع مسیر حرفه‌ای",
    description: "ورود جدی به دنیای توسعه‌ی نرم‌افزار و ساخت اولین پروژه‌های واقعی.",
  },
  {
    year: "۱۳۹۸",
    title: "تمرکز بر راهکارهای کسب‌وکار",
    description: "چرخش از کدنویسی صرف به حل مسائل واقعی کسب‌وکارها با نرم‌افزار.",
  },
  {
    year: "۱۴۰۰",
    title: "توسعه‌ی تخصص در اتوماسیون و ربات",
    description: "ساخت ربات، سیستم اتوماسیون و ابزار اختصاصی برای کسب‌وکارها.",
  },
  {
    year: "۱۴۰۳",
    title: "همکاری‌های بلندمدت",
    description: "اجرای پروژه‌های پیچیده‌تر و همکاری مستمر با کسب‌وکارهای در حال رشد.",
  },
];

export default async function AboutPage() {
  const [stats, content] = await Promise.all([getStats(), getContentMode()]);
  const statItems = [
    { value: stats.projects, suffix: "+", label: "پروژه‌ی تحویل‌شده" },
    { value: stats.clients, suffix: "+", label: "مشتری راضی" },
    { value: stats.experienceYears, suffix: "", label: "سال تجربه" },
    { value: stats.satisfaction, suffix: "٪", label: "رضایت مشتری" },
  ];

  return (
    <>
      <JsonLd data={[personSchema(), breadcrumbSchema([{ name: "درباره من", url: "/about" }])]} />
      <PageHeader
        eyebrow="درباره من"
        title="یک همکار فنی، نه‌فقط یک برنامه‌نویس"
        description={`سلام، من ${siteConfig.brand} هستم. کارم این است که مشکلات کسب‌وکارها را با نرم‌افزار حل کنم و به رشدشان کمک کنم.`}
        breadcrumbs={[{ name: "درباره من", href: "/about" }]}
      />

      {/* Intro */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-2xl font-bold md:text-3xl">
              چرا کارم را دوست دارم
            </h2>
            <div className="prose-content mt-5 max-w-none">
              <p>
                بیش از {toFaDigits(stats.experienceYears)} سال است که نرم‌افزار
                می‌سازم، اما چیزی که واقعاً برایم مهم است، کد نیست؛ نتیجه‌ای است که
                کد برای کسب‌وکار شما می‌سازد. یک فروش بیشتر، یک ساعت صرفه‌جویی، یک
                مشتری راضی‌تر.
              </p>
              <p>
                در این سال‌ها یاد گرفته‌ام که بهترین راهکار همیشه پیچیده‌ترین نیست.
                کارم را با گوش‌دادن شروع می‌کنم؛ اول مشکل شما را کامل می‌فهمم و بعد
                ساده‌ترین راهی را که آن را حل می‌کند پیشنهاد می‌دهم.
              </p>
              <p>
                به همکاری‌های یک‌باره اعتقادی ندارم. به‌دنبال ساختن رابطه‌ای بلندمدت
                هستم که در آن، همراه با رشد کسب‌وکار شما، محصول هم رشد کند.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              بیایید صحبت کنیم
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={1} className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {statItems.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft"
                >
                  <div className="text-3xl font-black gradient-text">
                    <Counter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Mission / Vision */}
      <Section className="bg-surface">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-border bg-card p-8 shadow-soft">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">مأموریت من</h3>
              <p className="leading-8 text-muted-foreground">
                کمک به کسب‌وکارها برای رشد از طریق نرم‌افزارهایی که واقعاً مشکل حل
                می‌کنند؛ ساده، سریع و قابل اعتماد.
              </p>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="h-full rounded-2xl border border-border bg-card p-8 shadow-soft">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-xl font-bold">چشم‌انداز من</h3>
              <p className="leading-8 text-muted-foreground">
                تبدیل‌شدن به قابل‌اعتمادترین همکار فنی برای کسب‌وکارهایی که می‌خواهند
                با فناوری، یک قدم از رقبا جلوتر باشند.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Values */}
      <Section>
        <SectionHeading eyebrow="ارزش‌ها" title="اصولی که به آن‌ها پایبندم" />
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
                  <p className="text-sm leading-7 text-muted-foreground">
                    {v.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Timeline */}
      <Section className="bg-surface">
        <SectionHeading
          eyebrow="مسیر من"
          title="نگاهی به مسیر حرفه‌ای"
          description={
            content.placeholder
              ? "سال‌ها و رویدادهای زیر نمونه هستند و با سوابق واقعی جایگزین می‌شوند."
              : undefined
          }
        />
        <div className="mx-auto mt-14 max-w-3xl">
          <div className="relative border-s-2 border-border ps-8">
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i}>
                <div className="relative mb-10 last:mb-0">
                  <span className="absolute -start-[2.6rem] grid h-8 w-8 place-items-center rounded-full gradient-brand text-xs font-bold text-primary-foreground">
                    <Heart className="h-3.5 w-3.5" />
                  </span>
                  <div className="text-sm font-bold text-primary">{item.year}</div>
                  <h3 className="mt-1 text-lg font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTA />
    </>
  );
}
