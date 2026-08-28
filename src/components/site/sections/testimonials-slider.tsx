"use client";

import { useRef } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { TestimonialCard } from "@/components/site/cards/testimonial-card";
import type { Testimonial } from "@prisma/client";

export function TestimonialsSlider({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(dir: number) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const amount = card ? card.offsetWidth + 24 : 360;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-[31.5%]"
          >
            <TestimonialCard testimonial={t} />
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          onClick={() => scroll(1)}
          aria-label="قبلی"
          className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-muted"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <button
          onClick={() => scroll(-1)}
          aria-label="بعدی"
          className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card transition-colors hover:bg-muted"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
