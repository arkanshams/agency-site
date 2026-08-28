import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  variant = "soft",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "soft" | "outline" | "glass";
}) {
  const variants = {
    soft: "bg-primary-soft text-primary",
    outline: "border border-border text-muted-foreground",
    glass: "glass text-foreground",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
