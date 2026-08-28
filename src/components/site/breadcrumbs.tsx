import { Link } from "@/i18n/navigation";
import { ChevronLeft, Home } from "lucide-react";

export interface Crumb {
  name: string;
  href: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="مسیر" className="flex items-center gap-1.5 text-sm">
      <Link
        href="/"
        className="text-muted-foreground transition-colors hover:text-primary"
        aria-label="خانه"
      >
        <Home className="h-4 w-4" />
      </Link>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={item.href} className="flex items-center gap-1.5">
            <ChevronLeft className="h-3.5 w-3.5 text-muted-foreground/50" />
            {last ? (
              <span className="font-medium text-foreground line-clamp-1">
                {item.name}
              </span>
            ) : (
              <Link
                href={item.href}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                {item.name}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
