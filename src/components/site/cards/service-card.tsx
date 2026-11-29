import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import type { Service } from "@prisma/client";

/**
 * Service card. Compact horizontal row on phones (icon beside text) so a
 * list of services stays scannable; stacked card from `sm` up.
 */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full gap-4 overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft-lg sm:flex-col sm:gap-0 sm:p-6"
    >
      <div className="pointer-events-none absolute -end-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:gradient-brand group-hover:text-primary-foreground sm:mb-5 sm:h-12 sm:w-12">
        <Icon name={service.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="mb-1 text-base font-bold sm:mb-2 sm:text-lg">{service.title}</h3>
        <p className="flex-1 text-sm leading-7 text-muted-foreground line-clamp-2 sm:mb-5 sm:line-clamp-none">
          {service.shortDesc}
        </p>
        <span className="mt-2 hidden items-center gap-1.5 text-sm font-semibold text-primary sm:inline-flex">
          بیشتر بدانید
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
        </span>
      </div>

      <ArrowLeft
        className="h-4 w-4 shrink-0 self-center text-primary sm:hidden"
        aria-hidden
      />
    </Link>
  );
}
