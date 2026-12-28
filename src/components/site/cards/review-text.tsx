"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";

/**
 * Review text clamped to a few lines, so one long review can't stretch the
 * cards next to it. When something is actually cut off, a button opens the
 * whole review in a dialog; the cards themselves never change height.
 */
export function ReviewText({
  review,
  clientName,
  projectName,
}: {
  review: string;
  clientName: string;
  projectName?: string | null;
}) {
  const textRef = useRef<HTMLQuoteElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [clipped, setClipped] = useState(false);
  const [open, setOpen] = useState(false);

  // Whether the text is cut depends on the card width, so re-check on resize.
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() =>
      setClipped(el.scrollHeight > el.clientHeight + 2)
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="mb-6 flex-1">
      <blockquote
        ref={textRef}
        className="line-clamp-4 whitespace-pre-line leading-8 text-foreground/90"
      >
        «{review}»
      </blockquote>

      {clipped && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`خواندن کامل نظر ${clientName}`}
          className="-mx-2 mt-1 rounded-lg px-2 py-1.5 text-sm font-semibold text-primary hover:underline"
        >
          خواندن کامل نظر
        </button>
      )}

      {open && (
        <dialog
          ref={dialogRef}
          aria-labelledby={titleId}
          onClose={() => setOpen(false)}
          // The padding lives on the inner box, so a click that lands on the
          // dialog element itself is a click on the backdrop.
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          className="m-auto max-h-[85dvh] w-[min(36rem,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-card p-0 text-foreground shadow-soft-lg backdrop:bg-black/60"
        >
          <div className="p-6 sm:p-8">
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-border pb-5">
              <div className="min-w-0">
                <h3 id={titleId} className="font-bold">
                  نظر {clientName}
                </h3>
                {projectName && (
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">{projectName}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="بستن"
                className="-me-2 -mt-2 grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="whitespace-pre-line leading-8">«{review}»</p>
          </div>
        </dialog>
      )}
    </div>
  );
}
