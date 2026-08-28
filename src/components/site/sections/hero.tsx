import { ArrowLeft, Play, Sparkles, CheckCircle2 } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getHero, getStats } from "@/lib/settings";
import { toFaDigits } from "@/lib/utils";
import { RatingStars } from "@/components/ui/rating-stars";

export async function Hero() {
  const [hero, stats, locale, t] = await Promise.all([
    getHero(),
    getStats(),
    getLocale(),
    getTranslations("hero"),
  ]);

  const isFa = locale === "fa";
  const num = (n: number) => (isFa ? toFaDigits(n) : String(n));

  // Persian uses editable DB hero content; English uses message catalog.
  const content = isFa
    ? {
        badge: hero.badge,
        pre: hero.highlight ? hero.title.split(hero.highlight)[0] : hero.title,
        highlight: hero.highlight,
        post: hero.highlight ? hero.title.split(hero.highlight)[1] ?? "" : "",
        subtitle: hero.subtitle,
        primary: hero.primaryCta.label,
        secondary: hero.secondaryCta.label,
      }
    : {
        badge: t("badge"),
        pre: t("title"),
        highlight: t("highlight"),
        post: "",
        subtitle: t("subtitle"),
        primary: t("primaryCta"),
        secondary: t("secondaryCta"),
      };

  return (
    <section className="relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -top-24 start-1/4 h-72 w-72 animate-blob rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute top-10 end-10 h-80 w-80 animate-blob rounded-full bg-accent-2/20 blur-3xl [animation-delay:4s]" />
        <div className="absolute bottom-0 start-10 h-72 w-72 animate-blob rounded-full bg-accent-3/20 blur-3xl [animation-delay:8s]" />
      </div>

      <div className="container-page">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-border glass px-4 py-2 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            {content.badge}
          </div>

          <h1 className="animate-fade-up text-balance text-4xl font-black leading-[1.15] [animation-delay:0.05s] sm:text-5xl md:text-6xl">
            {content.pre}
            {content.highlight && (
              <span className="gradient-text">{content.highlight}</span>
            )}
            {content.post}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-lg leading-9 text-muted-foreground [animation-delay:0.1s]">
            {content.subtitle}
          </p>

          <div className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 [animation-delay:0.15s] sm:flex-row">
            <Link
              href="/contact"
              className="btn-shine inline-flex h-13 w-full items-center justify-center gap-2 rounded-full gradient-brand px-8 text-base font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-glow sm:w-auto"
            >
              {content.primary}
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-8 text-base font-semibold transition-all hover:-translate-y-0.5 hover:border-primary/40 sm:w-auto"
            >
              <Play className="h-4 w-4" />
              {content.secondary}
            </Link>
          </div>

          <div className="mt-10 flex animate-fade-up flex-col items-center justify-center gap-4 text-sm text-muted-foreground [animation-delay:0.2s] sm:flex-row sm:gap-8">
            <div className="flex items-center gap-2">
              <RatingStars rating={5} size={15} />
              <span>{t("trustSatisfaction", { n: num(stats.satisfaction) })}</span>
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-success" />
              {t("trustProjects", { n: num(stats.projects) })}
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              {t("trustExperience", { n: num(stats.experienceYears) })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
