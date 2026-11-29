import { coverGradient, initials } from "@/lib/cover";
import { cn } from "@/lib/utils";

export function Avatar({
  name,
  src,
  size = 48,
  className,
}: {
  name: string;
  src?: string | null;
  size?: number;
  className?: string;
}) {
  const { background } = coverGradient(name);
  if (src) {
    return (
      // Admin-uploaded avatars of arbitrary origin; tiny and lazy-loaded.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
        className={cn("rounded-full object-cover", className)}
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full font-semibold text-white",
        className
      )}
      style={{ width: size, height: size, background, fontSize: size * 0.36 }}
      aria-label={name}
    >
      {initials(name)}
    </div>
  );
}
