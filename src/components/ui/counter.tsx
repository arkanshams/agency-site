"use client";

import { useEffect, useRef, useState } from "react";
import { toFaDigits } from "@/lib/utils";

/**
 * Number that counts up when scrolled into view.
 *
 * The final value is what gets server-rendered, so visitors on a slow
 * connection and search engines never see "۰ پروژه". Only a counter that is
 * still below the fold once the page is live resets to zero and counts up.
 */
export function Counter({
  value,
  suffix = "",
  prefix = "",
  duration = 1200,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const decimals = String(value).split(".")[1]?.length ?? 0;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          // Already on screen: leave the real value alone.
          if (entry.isIntersecting) observer.disconnect();
          else setDisplay(0);
          return;
        }
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          // easeOutExpo
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          setDisplay(progress === 1 ? value : eased * value);
          if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "-40px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  const fmt = (n: number) => toFaDigits(n.toFixed(decimals)).replace(".", "٫");

  return (
    <span ref={ref}>
      {prefix}
      {fmt(display)}
      {suffix}
    </span>
  );
}
