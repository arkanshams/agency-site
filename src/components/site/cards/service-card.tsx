import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import type { Service } from "@prisma/client";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft-lg"
    >
      {/* hover glow */}
      <div className="pointer-events-none absolute -end-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

      <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:gradient-brand group-hover:text-primary-foreground">
        <Icon name={service.icon} className="h-6 w-6" />
      </div>

      <h3 className="mb-2 text-lg font-bold">{service.title}</h3>
      <p className="mb-5 flex-1 text-sm leading-7 text-muted-foreground">
        {service.shortDesc}
      </p>

      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        بیشتر بدانید
        <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
      </span>
    </Link>
  );
}
