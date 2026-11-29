"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Link } from "@/i18n/navigation";

/** Shared fallback UI for route error boundaries (error.tsx files). */
export function ErrorView({
  error,
  retry,
  homeHref = "/",
  homeLabel = "بازگشت به صفحه‌ی اصلی",
}: {
  error: Error & { digest?: string };
  retry: () => void;
  homeHref?: string;
  homeLabel?: string;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="container-page flex min-h-[60vh] flex-col items-center justify-center gap-5 py-20 text-center">
      <span className="ledger-figure rounded-full border border-dashed border-rule-strong px-3 py-1 text-xs text-muted-foreground" dir="ltr">
        ERR{error.digest ? ` · ${error.digest.slice(0, 8)}` : ""}
      </span>
      <h1 className="text-3xl md:text-4xl">مشکلی پیش آمد</h1>
      <p className="max-w-md leading-8 text-muted-foreground">
        در بارگذاری این بخش خطایی رخ داد. لطفاً دوباره تلاش کنید؛ اگر مشکل ادامه داشت، از صفحه‌ی تماس با ما در ارتباط باشید.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => retry()}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full gradient-brand px-7 text-sm font-bold text-primary-foreground shadow-soft transition-transform hover:-translate-y-0.5"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          تلاش دوباره
        </button>
        <Link
          href={homeHref}
          className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-7 text-sm font-semibold transition-colors hover:border-primary/40"
        >
          {homeLabel}
        </Link>
      </div>
    </div>
  );
}
