import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingStars({
  rating,
  className,
  size = 16,
}: {
  rating: number;
  className?: string;
  size?: number;
}) {
  return (
    <div
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`${rating} از ۵`}
      dir="ltr"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={
            i < rating
              ? "fill-star text-star"
              : "fill-transparent text-muted-foreground/40"
          }
          strokeWidth={1.5}
          aria-hidden
        />
      ))}
    </div>
  );
}
