import { Info } from "lucide-react";

/**
 * Slim site-wide notice shown while content mode is "placeholder"
 * (Admin → Settings). Makes it explicit that statistics, testimonials and
 * case studies are samples, so nothing invented is presented as real.
 */
export function SampleNotice({ sampleReviews }: { sampleReviews: boolean }) {
  return (
    <div
      role="note"
      className="border-b border-rule-strong bg-primary-soft text-[11px] text-foreground/80 sm:text-xs"
    >
      <div className="container-page flex items-center justify-center gap-2 py-1.5 text-center sm:py-2">
        <Info className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
        <span className="sm:hidden">نسخه‌ی پیش‌نمایش — آمار و نمونه‌کارها فعلاً نمونه هستند.</span>
        <span className="hidden sm:inline">
          نسخه‌ی پیش‌نمایش: {sampleReviews ? "آمار، نظرات مشتریان" : "آمار"} و نمونه‌کارهای این سایت فعلاً نمونه هستند و به‌زودی با اطلاعات واقعی جایگزین می‌شوند.
        </span>
      </div>
    </div>
  );
}
