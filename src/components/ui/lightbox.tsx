"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { cn, toFaDigits } from "@/lib/utils";

export type LightboxImage = { src: string; alt: string };

const OpenContext = createContext<(index: number) => void>(() => {});

/**
 * Full-screen image viewer for a set of images.
 *
 * Wrap the part of the page that holds the images, and wrap each clickable
 * image in <LightboxTrigger index={…}>. Built on the native <dialog>
 * (showModal): focus is trapped and returned, Esc closes, and the page behind
 * is inert. Also closes with the × button or a click outside the image;
 * arrows / swipe move between images (RTL: "next" is to the left).
 */
export function Lightbox({
  images,
  children,
}: {
  images: LightboxImage[];
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const count = images.length;

  const open = useCallback((i: number) => {
    opener.current = document.activeElement as HTMLElement | null;
    setIndex(i);
  }, []);
  const close = useCallback(() => dialogRef.current?.close(), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % count)),
    [count]
  );
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + count) % count)),
    [count]
  );

  // Keep the native dialog in sync with the chosen image; lock page scroll
  // while it is open.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (index !== null && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (index === null && d.open) {
      d.close();
    }
  }, [index]);

  // Runs for every way of closing (×, outside click, Esc). The `close` event
  // is dispatched asynchronously, so after a quick close-and-reopen it can
  // arrive while the dialog is open again; ignore it then.
  function onClose() {
    if (dialogRef.current?.open) return;
    document.documentElement.style.overflow = "";
    setIndex(null);
    opener.current?.focus();
  }

  function onClick(e: React.MouseEvent<HTMLDialogElement>) {
    // Anything that isn't the image itself or a control closes the viewer.
    if (!(e.target as HTMLElement).closest("[data-lightbox-keep]")) close();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDialogElement>) {
    if (count < 2) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      prev();
    }
  }

  const current = index === null ? null : images[index];

  return (
    <OpenContext.Provider value={open}>
      {children}

      <dialog
        ref={dialogRef}
        onClose={onClose}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null || count < 2) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) (dx > 0 ? next : prev)();
        }}
        aria-label={current?.alt ?? "نمایش تصویر"}
        className="lightbox fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white outline-none"
      >
        {current && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-3 sm:p-6">
            <div className="flex w-full max-w-[1600px] items-center justify-between gap-3">
              <span className="ledger-figure rounded-full bg-white/10 px-3 py-1 text-sm" aria-live="polite">
                {count > 1 ? `${toFaDigits(index! + 1)} از ${toFaDigits(count)}` : ""}
              </span>
              <button
                type="button"
                data-lightbox-keep
                onClick={close}
                autoFocus
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
                aria-label="بستن"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="relative flex min-h-0 w-full max-w-[1600px] flex-1 items-center justify-center">
              <div data-lightbox-keep className="relative h-full w-full">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  // Full-size view shows the original upload: maximum detail,
                  // no optimizer work, and a URL distinct from the lazy
                  // thumbnails (sharing one made the viewer wait on them).
                  unoptimized
                  priority
                  className="lightbox-img object-contain"
                />
              </div>

              {count > 1 && (
                <>
                  <button
                    type="button"
                    data-lightbox-keep
                    onClick={prev}
                    className="absolute start-1 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/50 backdrop-blur transition-colors hover:bg-black/70 sm:start-2"
                    aria-label="تصویر قبلی"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    data-lightbox-keep
                    onClick={next}
                    className="absolute end-1 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/50 backdrop-blur transition-colors hover:bg-black/70 sm:end-2"
                    aria-label="تصویر بعدی"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            <p className="max-w-3xl text-center text-sm text-white/75">{current.alt}</p>
          </div>
        )}
      </dialog>
    </OpenContext.Provider>
  );
}

/** Makes its content open the surrounding <Lightbox> at `index`. */
export function LightboxTrigger({
  index,
  label,
  className,
  children,
}: {
  index: number;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  const open = useContext(OpenContext);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.currentTarget.focus();
        open(index);
      }}
      aria-label={`بزرگ‌نمایی: ${label}`}
      className={cn("group relative block w-full cursor-zoom-in text-start", className)}
    >
      {children}
      <span
        className="pointer-events-none absolute bottom-3 end-3 grid h-10 w-10 place-items-center rounded-full bg-black/55 text-white opacity-90 backdrop-blur transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
        aria-hidden
      >
        <Maximize2 className="h-4 w-4" />
      </span>
    </button>
  );
}
