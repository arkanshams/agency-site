import Image from "next/image";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

/** `sizes` for images shown in the 1/2/3-column card grids. */
export const CARD_SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

/** True when a cover/gallery value is an actual image path (e.g. /uploads/…). */
export function isImageSrc(value?: string | null): value is string {
  return !!value && (value.startsWith("/") || /^https?:\/\//.test(value));
}

type Variant = "web" | "store" | "app" | "bot" | "dashboard";

const ACCENTS = [
  { a: "#e8a33d", b: "#2dd4bf" },
  { a: "#2dd4bf", b: "#e8a33d" },
  { a: "#f0b75a", b: "#5b8def" },
];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

/**
 * Project cover. Shows the real screenshot when `cover` is an image path;
 * otherwise draws a blueprint-style product mockup (window frame + skeleton
 * UI) that matches the project category, so cards never look like broken
 * images while real screenshots are pending.
 */
export function ProjectCover({
  seed,
  category,
  cover,
  alt,
  className,
  priority,
  sizes = CARD_SIZES,
  quality = 85,
  children,
}: {
  seed: string;
  category?: string | null;
  cover?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Rendered width hint; pass the real width for full-width heroes. */
  sizes?: string;
  quality?: number;
  children?: React.ReactNode;
}) {
  if (isImageSrc(cover)) {
    return (
      <div className={cn("relative overflow-hidden bg-ink", className)}>
        <Image
          src={cover}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          quality={quality}
          className="object-cover"
        />
        {children}
      </div>
    );
  }

  const variant: Variant = (["web", "store", "app", "bot", "dashboard"] as const).includes(
    category as Variant
  )
    ? (category as Variant)
    : "web";
  const { a, b } = ACCENTS[hash(seed) % ACCENTS.length];

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{
        background: `radial-gradient(70% 90% at 100% 0%, ${a}38, transparent 60%), radial-gradient(60% 80% at 0% 100%, ${b}26, transparent 60%), #0b1220`,
      }}
      role="img"
      aria-label={alt}
    >
      {/* blueprint grid */}
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.08) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
        aria-hidden
      />

      {/* window */}
      <div
        className="absolute inset-x-[9%] top-[16%] bottom-[-6%] overflow-hidden rounded-t-xl border border-white/10 bg-[#101a2c]/90 shadow-[0_20px_60px_rgba(0,0,0,.45)]"
        aria-hidden
      >
        <div className="flex h-[11%] min-h-4 items-center gap-1.5 border-b border-white/10 px-3" dir="ltr">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <span className="ms-3 h-1.5 w-1/3 rounded-full bg-white/10" />
        </div>
        <div className="h-[89%] p-[4%]">
          <Mock variant={variant} a={a} b={b} />
        </div>
      </div>

      {children}
    </div>
  );
}

function Bar({ w, c = "rgba(255,255,255,.14)", h = 6 }: { w: string; c?: string; h?: number }) {
  return <span className="block rounded-full" style={{ width: w, height: h, background: c }} />;
}

function Mock({ variant, a, b }: { variant: Variant; a: string; b: string }) {
  switch (variant) {
    case "store":
      return (
        <div className="grid h-full grid-cols-3 gap-[5%]">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex flex-col gap-1.5 rounded-lg bg-white/[.04] p-[8%]">
              <span className="block aspect-square w-full rounded-md" style={{ background: i % 2 ? `${b}33` : `${a}33` }} />
              <Bar w="80%" />
              <Bar w="45%" c={a} h={5} />
            </div>
          ))}
        </div>
      );
    case "bot":
      return (
        <div className="flex h-full flex-col justify-end gap-2.5 pb-[6%]">
          <span className="max-w-[60%] self-start rounded-2xl rounded-bl-sm bg-white/[.08] px-3 py-2"><Bar w="7rem" /></span>
          <span className="max-w-[60%] self-end rounded-2xl rounded-br-sm px-3 py-2" style={{ background: `${a}40` }}><Bar w="5rem" c={a} /></span>
          <span className="max-w-[60%] self-start rounded-2xl rounded-bl-sm bg-white/[.08] px-3 py-2 space-y-1.5"><Bar w="8rem" /><Bar w="5rem" /></span>
          <div className="mt-1 flex gap-2">
            <span className="h-5 flex-1 rounded-full border border-white/10" />
            <span className="h-5 w-5 rounded-full" style={{ background: b }} />
          </div>
        </div>
      );
    case "app":
    case "dashboard":
      return (
        <div className="flex h-full gap-[4%]">
          <div className="flex w-[22%] flex-col gap-2 rounded-lg bg-white/[.04] p-[6%]">
            <span className="mb-1 h-2 w-2/3 rounded-full" style={{ background: a }} />
            <Bar w="90%" /><Bar w="70%" /><Bar w="80%" /><Bar w="60%" />
          </div>
          <div className="flex flex-1 flex-col gap-[5%]">
            <div className="grid grid-cols-3 gap-[4%]">
              {[a, b, "rgba(255,255,255,.3)"].map((c, i) => (
                <div key={i} className="space-y-1.5 rounded-lg bg-white/[.04] p-[10%]">
                  <Bar w="50%" />
                  <Bar w="70%" c={c} h={8} />
                </div>
              ))}
            </div>
            <div className="flex flex-1 items-end gap-[4%] rounded-lg bg-white/[.04] p-[5%]" dir="ltr">
              {[40, 65, 50, 80, 60, 92, 72].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{ height: `${h}%`, background: i === 5 ? a : `${b}55` }}
                />
              ))}
            </div>
          </div>
        </div>
      );
    default:
      return (
        <div className="flex h-full flex-col gap-[6%]">
          <div className="flex items-center justify-between">
            <span className="h-2 w-[18%] rounded-full" style={{ background: a }} />
            <div className="flex gap-2"><Bar w="2rem" /><Bar w="2rem" /><Bar w="2rem" /></div>
          </div>
          <div className="space-y-2 pt-[3%]">
            <Bar w="62%" c="rgba(255,255,255,.3)" h={9} />
            <Bar w="44%" c="rgba(255,255,255,.3)" h={9} />
            <Bar w="55%" />
            <span className="mt-2 block h-4 w-[22%] rounded-full" style={{ background: a }} />
          </div>
          <div className="mt-auto grid grid-cols-3 gap-[4%]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-1.5 rounded-lg bg-white/[.04] p-[10%]">
                <span className="block h-3 w-3 rounded" style={{ background: i === 1 ? b : `${a}aa` }} />
                <Bar w="80%" /><Bar w="55%" />
              </div>
            ))}
          </div>
        </div>
      );
  }
}

const ARTICLE_ICONS: Record<string, string> = {
  "web-design": "LayoutTemplate",
  automation: "Workflow",
  business: "TrendingUp",
  ai: "Brain",
  seo: "Search",
};

/**
 * Blog cover. Real image when `cover` is an image path; otherwise an
 * editorial blueprint card: category icon on a ruled ink background.
 */
export function ArticleCover({
  seed,
  categorySlug,
  cover,
  alt,
  className,
  priority,
  sizes = CARD_SIZES,
  quality = 85,
}: {
  seed: string;
  categorySlug?: string | null;
  cover?: string | null;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  quality?: number;
}) {
  if (isImageSrc(cover)) {
    return (
      <div className={cn("relative overflow-hidden bg-ink", className)}>
        <Image
          src={cover}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          quality={quality}
          className="object-cover"
        />
      </div>
    );
  }
  const { a, b } = ACCENTS[hash(seed) % ACCENTS.length];
  const icon = ARTICLE_ICONS[categorySlug ?? ""] ?? "FileText";
  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{
        background: `radial-gradient(60% 90% at 0% 0%, ${a}30, transparent 60%), radial-gradient(50% 80% at 100% 100%, ${b}22, transparent 60%), #0b1220`,
      }}
      role="img"
      aria-label={alt}
    >
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: "linear-gradient(rgba(148,163,184,.09) 1px, transparent 1px)",
          backgroundSize: "100% 18px",
        }}
        aria-hidden
      />
      <div className="absolute inset-y-0 start-[14%] w-px bg-[#e8a33d]/30" aria-hidden />
      <div className="absolute inset-0 grid place-items-center" aria-hidden>
        <span
          className="grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/[.06] backdrop-blur-sm"
          style={{ color: a, boxShadow: `0 0 0 8px ${a}12` }}
        >
          <Icon name={icon} className="h-8 w-8" strokeWidth={1.5} />
        </span>
      </div>
    </div>
  );
}
