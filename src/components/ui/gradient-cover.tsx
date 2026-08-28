import { coverGradient } from "@/lib/cover";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

/** Deterministic gradient cover used for portfolio & blog cards. */
export function GradientCover({
  seed,
  label,
  icon,
  className,
  children,
}: {
  seed: string;
  label?: string;
  icon?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const { background } = coverGradient(seed);
  return (
    <div
      className={cn(
        "relative overflow-hidden isolate",
        className
      )}
      style={{ background }}
    >
      {/* Decorative light blobs */}
      <div className="absolute -top-8 -end-8 h-40 w-40 rounded-full bg-white/20 blur-2xl" />
      <div className="absolute -bottom-10 -start-6 h-40 w-40 rounded-full bg-black/10 blur-2xl" />
      {/* subtle noise/grid */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />
      {icon && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon name={icon} className="h-16 w-16 text-white/85" strokeWidth={1.25} />
        </div>
      )}
      {label && (
        <div className="absolute inset-x-0 bottom-0 p-5">
          <span className="text-sm font-semibold text-white drop-shadow">
            {label}
          </span>
        </div>
      )}
      {children}
    </div>
  );
}
