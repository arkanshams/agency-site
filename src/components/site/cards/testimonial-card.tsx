import { Quote } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { RatingStars } from "@/components/ui/rating-stars";
import { isImportedReview } from "@/lib/reviews/source";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@prisma/client";
import { ReviewText } from "./review-text";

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
      <RatingStars rating={testimonial.rating} className="mb-4 self-start" />
      <ReviewText
        review={testimonial.review}
        clientName={testimonial.clientName}
        projectName={testimonial.projectName}
      />
      <figcaption className="flex items-center gap-3 border-t border-border pt-5">
        <Avatar name={testimonial.clientName} src={testimonial.avatar} size={44} className="shrink-0" />
        <div className="min-w-0">
          <div className="text-sm font-bold">{testimonial.clientName}</div>
          {testimonial.projectName && (
            <div className="mt-0.5 line-clamp-2 text-xs leading-5 text-foreground/80">
              {testimonial.projectName}
            </div>
          )}
          {testimonial.company && (
            <div className="text-xs text-muted-foreground">
              {testimonial.company}
            </div>
          )}
          {isImportedReview(testimonial) && (
            <div className="mt-0.5 text-xs text-muted-foreground">ثبت‌شده در پارس‌کدرز</div>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
