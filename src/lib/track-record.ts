import type { StatsSettings } from "@/lib/settings";

export type TrackRecordRow = { key: string; label: string; value: number; suffix: string };

/**
 * The owner's track record as label/value rows, in display order. `t` is the
 * "hero" translator. Figures set to 0 are left out.
 */
export function trackRecordRows(
  stats: StatsSettings,
  t: (key: string) => string
): TrackRecordRow[] {
  return [
    { key: "projects", value: stats.projects, suffix: "" },
    { key: "rating", value: stats.rating, suffix: "" },
    { key: "satisfaction", value: stats.satisfaction, suffix: "٪" },
    { key: "clients", value: stats.clients, suffix: "" },
    { key: "experience", value: stats.experienceYears, suffix: "" },
  ]
    .filter((row) => row.value > 0)
    .map((row) => ({ ...row, label: t(`ledger.${row.key}`) }));
}
