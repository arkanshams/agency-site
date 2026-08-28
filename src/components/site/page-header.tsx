import { Breadcrumbs, type Crumb } from "./breadcrumbs";

export function PageHeader({
  title,
  description,
  breadcrumbs,
  eyebrow,
  children,
}: {
  title: string;
  description?: string;
  breadcrumbs?: Crumb[];
  eyebrow?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute -top-20 start-1/3 h-64 w-64 rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -top-10 end-10 h-64 w-64 rounded-full bg-accent-2/10 blur-3xl" />
      </div>

      <div className="container-page py-12 md:py-16">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="mb-6">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        {eyebrow && (
          <span className="mb-3 inline-block text-sm font-semibold text-primary">
            {eyebrow}
          </span>
        )}
        <h1 className="max-w-3xl text-3xl font-black leading-tight text-balance md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
