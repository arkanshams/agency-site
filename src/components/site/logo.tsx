import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  showText = true,
}: {
  className?: string;
  showText?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label={siteConfig.brand}
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-xl gradient-brand text-primary-foreground shadow-soft transition-transform duration-300 group-hover:scale-105">
        <span className="font-display text-xl leading-none">{siteConfig.brand.trim().charAt(0)}</span>
      </span>
      {showText && (
        <span className="text-lg font-extrabold tracking-tight">
          {siteConfig.brand}
        </span>
      )}
    </Link>
  );
}
