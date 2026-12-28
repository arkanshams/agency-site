"use client";

import { useFormStatus } from "react-dom";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

/** Submit button for the "import reviews now" form. */
export function SyncReviewsButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-medium transition-colors hover:bg-muted disabled:opacity-60"
    >
      <RefreshCw className={cn("h-4 w-4", pending && "animate-spin")} />
      {pending ? "در حال دریافت…" : "دریافت نظرهای جدید"}
    </button>
  );
}
