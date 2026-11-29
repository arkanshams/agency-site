import { getTranslations } from "next-intl/server";
import { Home, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  const tNav = await getTranslations("nav");

  return (
    <main className="flex flex-1 items-center justify-center px-5 py-24">
      <div className="text-center">
        <div className="relative mx-auto mb-8 w-fit">
          <span className="select-none text-[9rem] font-black leading-none gradient-text md:text-[12rem]">
            404
          </span>
          <div className="pointer-events-none absolute inset-0 -z-10 blur-3xl">
            <div className="mx-auto h-40 w-40 rounded-full bg-primary/20" />
          </div>
        </div>
        <h1 className="text-2xl font-bold md:text-3xl">{t("title")}</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          {t("description")}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full gradient-brand px-7 text-sm font-semibold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
          >
            <Home className="h-4 w-4" />
            {t("home")}
          </Link>
          <Link
            href="/blog"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-card px-7 text-sm font-semibold transition-colors hover:border-primary/40"
          >
            <Search className="h-4 w-4" />
            {t("blog")}
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link href="/services" className="transition-colors hover:text-primary">
            {tNav("services")}
          </Link>
          <Link href="/portfolio" className="transition-colors hover:text-primary">
            {tNav("portfolio")}
          </Link>
          <Link href="/contact" className="transition-colors hover:text-primary">
            {tNav("contact")}
          </Link>
        </div>
      </div>
    </main>
  );
}
