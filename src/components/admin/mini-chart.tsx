import { toFaDigits } from "@/lib/utils";

/** Simple dependency-free SVG bar chart for the dashboard. */
export function MiniBarChart({
  data,
}: {
  data: { label: string; value: number }[];
}) {
  if (data.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-muted-foreground">
        داده‌ای برای نمایش نیست.
      </p>
    );
  }
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="flex items-end gap-3" style={{ height: 200 }}>
      {data.map((d, i) => {
        const h = Math.max(6, (d.value / max) * 160);
        return (
          <div key={i} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground">
              {toFaDigits(d.value)}
            </span>
            <div
              className="w-full rounded-t-lg gradient-brand transition-all"
              style={{ height: h }}
              title={`${d.label}: ${d.value}`}
            />
            <span className="line-clamp-1 max-w-full text-[11px] text-muted-foreground">
              {d.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
