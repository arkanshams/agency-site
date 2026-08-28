"use client";

import { useLocale } from "next-intl";
import { Languages } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const other = locale === "fa" ? "en" : "fa";

  return (
    <button
      onClick={() => router.replace(pathname, { locale: other })}
      aria-label="تغییر زبان / Change language"
      className={cn(
        "inline-flex h-10 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted",
        className
      )}
    >
      <Languages className="h-4 w-4" />
      {other === "en" ? "EN" : "فا"}
    </button>
  );
}
