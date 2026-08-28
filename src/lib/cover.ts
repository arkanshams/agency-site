/**
 * Deterministic gradient generator — turns any seed string into a stable,
 * premium-looking gradient. Used for portfolio covers, blog covers and avatars
 * so the site looks intentional with zero external image dependencies.
 */

const PALETTES: [string, string, string][] = [
  ["#4f46e5", "#7c3aed", "#db2777"],
  ["#0ea5e9", "#6366f1", "#8b5cf6"],
  ["#059669", "#0d9488", "#0ea5e9"],
  ["#f59e0b", "#ef4444", "#db2777"],
  ["#8b5cf6", "#d946ef", "#f43f5e"],
  ["#0891b2", "#2563eb", "#4f46e5"],
  ["#e11d48", "#f97316", "#f59e0b"],
  ["#7c3aed", "#2563eb", "#06b6d4"],
];

function hash(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h << 5) - h + seed.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function coverGradient(seed: string): {
  background: string;
  colors: [string, string, string];
} {
  const h = hash(seed);
  const colors = PALETTES[h % PALETTES.length];
  const angle = (h % 6) * 30 + 120;
  return {
    colors,
    background: `linear-gradient(${angle}deg, ${colors[0]} 0%, ${colors[1]} 50%, ${colors[2]} 100%)`,
  };
}

/** Two-letter initials from a name, for avatar placeholders. */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2);
  return (parts[0][0] || "") + (parts[parts.length - 1][0] || "");
}
