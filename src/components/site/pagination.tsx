import { Link } from "@/i18n/navigation";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { cn, toFaDigits } from "@/lib/utils";

export function Pagination({
  page,
  totalPages,
  makeHref,
}: {
  page: number;
  totalPages: number;
  makeHref: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, start + 4);
  for (let i = start; i <= end; i++) pages.push(i);

  const linkBase =
    "grid h-10 min-w-10 place-items-center rounded-xl border border-border px-3 text-sm font-medium transition-colors";

  return (
    <nav
      aria-label="صفحه‌بندی"
      className="mt-14 flex items-center justify-center gap-2"
    >
      {page > 1 ? (
        <Link href={makeHref(page - 1)} className={cn(linkBase, "hover:bg-muted")} aria-label="صفحه قبل">
          <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <span className={cn(linkBase, "opacity-40")}>
          <ChevronRight className="h-4 w-4" />
        </span>
      )}

      {start > 1 && (
        <>
          <Link href={makeHref(1)} className={cn(linkBase, "hover:bg-muted")}>
            {toFaDigits(1)}
          </Link>
          <span className="px-1 text-muted-foreground">…</span>
        </>
      )}

      {pages.map((p) => (
        <Link
          key={p}
          href={makeHref(p)}
          aria-current={p === page ? "page" : undefined}
          className={cn(
            linkBase,
            p === page
              ? "gradient-brand border-transparent text-primary-foreground"
              : "hover:bg-muted"
          )}
        >
          {toFaDigits(p)}
        </Link>
      ))}

      {end < totalPages && (
        <>
          <span className="px-1 text-muted-foreground">…</span>
          <Link href={makeHref(totalPages)} className={cn(linkBase, "hover:bg-muted")}>
            {toFaDigits(totalPages)}
          </Link>
        </>
      )}

      {page < totalPages ? (
        <Link href={makeHref(page + 1)} className={cn(linkBase, "hover:bg-muted")} aria-label="صفحه بعد">
          <ChevronLeft className="h-4 w-4" />
        </Link>
      ) : (
        <span className={cn(linkBase, "opacity-40")}>
          <ChevronLeft className="h-4 w-4" />
        </span>
      )}
    </nav>
  );
}
