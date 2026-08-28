import { Quote } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { RatingStars } from "@/components/ui/rating-stars";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@prisma/client";

export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "relative flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-soft",
        className
      )}
    >
      <Quote className="absolute end-6 top-6 h-8 w-8 text-primary/15" />
      <RatingStars rating={testimonial.rating} className="mb-4" />
      <blockquote className="mb-6 flex-1 leading-8 text-foreground/90">
        «{testimonial.review}»
      </blockquote>
      <figcaption className="flex items-center gap-3 border-t border-border pt-5">
        <Avatar name={testimonial.clientName} src={testimonial.avatar} size={44} />
        <div>
          <div className="text-sm font-bold">{testimonial.clientName}</div>
          {testimonial.company && (
            <div className="text-xs text-muted-foreground">
              {testimonial.company}
            </div>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
