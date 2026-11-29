import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "gradient-brand text-primary-foreground shadow-soft hover:shadow-glow hover:-translate-y-0.5 btn-shine",
  secondary:
    "bg-card text-foreground border border-border shadow-soft hover:-translate-y-0.5 hover:border-primary/40",
  outline:
    "border border-border text-foreground hover:bg-muted hover:border-primary/40",
  ghost: "text-foreground hover:bg-muted",
  white:
    "bg-white text-ink shadow-soft hover:-translate-y-0.5 hover:shadow-soft-lg btn-shine",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm gap-1.5",
  md: "h-11 px-6 text-sm gap-2",
  lg: "h-13 px-8 text-base gap-2.5",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

const base =
  "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50 disabled:pointer-events-none select-none";

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: BaseProps &
  ({ href: string } | { href?: undefined }) &
  React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export function buttonClasses(variant: Variant = "primary", size: Size = "md") {
  return cn(base, variants[variant], sizes[size]);
}
