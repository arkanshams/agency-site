import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getHero, getStats, getContentMode } from "@/lib/settings";
import { toFaDigits } from "@/lib/utils";
import { Counter } from "@/components/ui/counter";
import { siteConfig } from "@/config/site";

/**
 * Homepage hero: business-first headline on the start side, and the signature
 * "Live Build Ledger" on the end side — the site's statistics rendered as a
 * structured ledger (hairline rules, tabular figures, saffron highlights).
 */
export async function Hero() {
  const [hero, stats, content, t] = await Promise.all([
    getHero(),
    getStats(),
    getContentMode(),
    getTranslations("hero"),
  ]);

  const [pre, post] = hero.highlight
    ? [
        hero.title.split(hero.highlight)[0],
        hero.title.split(hero.highlight)[1] ?? "",
      ]
    : [hero.title, ""];

  const today = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  const rows = [
    { code: "PRJ", label: t("ledger.projects"), value: stats.projects, suffix: "+" },
    { code: "CLT", label: t("ledger.clients"), value: stats.clients, suffix: "+" },
    { code: "EXP", label: t("ledger.experience"), value: stats.experienceYears, suffix: "" },
    { code: "SAT", label: t("ledger.satisfaction"), value: stats.satisfaction, suffix: "٪" },
  ];

  const points = t.raw("points") as string[];

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        <div className="absolute -top-32 end-0 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute bottom-0 start-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Copy */}
        <div className="lg:col-span-7">
          {/* Who you'll be working with — a person, not an anonymous agency. */}
          <div className="mb-7 flex animate-fade-up flex-wrap items-center gap-x-4 gap-y-3">
            <div className="flex items-center gap-3">
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full gradient-brand font-display text-xl text-primary-foreground shadow-soft ring-4 ring-primary/15"
                aria-hidden
              >
                {siteConfig.brand.trim().charAt(0)}
              </span>
              <div className="leading-tight">
                <div className="text-sm font-bold">{siteConfig.brand}</div>
                <div className="mt-1 text-xs text-muted-foreground">{siteConfig.role}</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
              <span className="relative flex h-2 w-2" aria-hidden>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              {hero.badge}
            </span>
          </div>

          {/* No entrance animation on the LCP heading: it paints immediately. */}
          <h1 className="text-balance text-[2.5rem] leading-[1.35] sm:text-5xl sm:leading-[1.4] lg:text-6xl">
            {pre}
            {hero.highlight && <span className="gradient-text">{hero.highlight}</span>}
            {post}
          </h1>

          <p className="mt-5 max-w-2xl animate-fade-up text-base leading-8 text-muted-foreground [animation-delay:0.1s] sm:text-lg sm:leading-9">
            {hero.subtitle}
          </p>

          <ul className="mt-6 grid animate-fade-up gap-2 text-sm text-foreground/85 [animation-delay:0.12s] sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:0.15s] sm:flex-row">
            <Link
              href={hero.primaryCta.href || "/contact"}
              className="btn-shine inline-flex h-13 items-center justify-center gap-2 rounded-full gradient-brand px-8 text-base font-bold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-glow"
            >
              {hero.primaryCta.label}
              <ArrowLeft className="h-5 w-5" aria-hidden />
            </Link>
            <Link
              href={hero.secondaryCta.href || "/portfolio"}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-border bg-card px-8 text-base font-semibold transition-all hover:-translate-y-0.5 hover:border-primary/40"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Live Build Ledger */}
        <div className="animate-fade-up [animation-delay:0.2s] lg:col-span-5">
          <figure
            className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft-lg"
            aria-labelledby="ledger-title"
          >
            {/* saffron seal edge */}
            <div className="absolute inset-y-0 start-0 w-1 gradient-brand" aria-hidden />

            <header className="flex items-center justify-between gap-4 border-b border-rule-strong px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
                <figcaption id="ledger-title" className="text-sm font-bold">
                  {t("ledger.title")}
                </figcaption>
              </div>
              <span className="ledger-figure text-xs text-muted-foreground" dir="ltr">
                {today}
              </span>
            </header>

            <dl className="px-6">
              {rows.map((row, i) => (
                <div key={row.code} className="ledger-row flex items-center gap-3 py-4">
                  <span className="ledger-figure w-10 shrink-0 text-[11px] text-muted-foreground" dir="ltr">
                    {toFaDigits(String(i + 1).padStart(2, "0"))}
                  </span>
                  <dt className="text-sm text-muted-foreground">{row.label}</dt>
                  <span className="mx-1 h-0 min-w-6 flex-1 border-b-2 border-dotted border-rule-strong" aria-hidden />
                  <dd className="ledger-figure text-2xl font-bold leading-none text-primary sm:text-3xl">
                    <Counter value={row.value} suffix={row.suffix} />
                  </dd>
                </div>
              ))}
            </dl>

            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-rule-strong bg-surface/60 px-6 py-3.5 text-xs">
              <span className="flex items-center gap-2 text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                {t("ledger.status")}
              </span>
              {content.placeholder && (
                <span className="rounded-full border border-dashed border-rule-strong px-2.5 py-0.5 text-muted-foreground">
                  {t("ledger.sample")}
                </span>
              )}
            </footer>
          </figure>
        </div>
      </div>
    </section>
  );
}
