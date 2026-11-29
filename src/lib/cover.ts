/**
 * Deterministic gradient generator — turns any seed string into a stable,
 * premium-looking gradient. Used for portfolio covers, blog covers and avatars
 * so the site looks intentional with zero external image dependencies.
 */

// Blueprint palettes: ink-navy bases with saffron / teal light. White text
// and icons always sit on a dark base, in both themes.
const PALETTES: [string, string, string][] = [
  ["#0b1220", "#16243d", "#e8a33d"],
  ["#0b1220", "#123236", "#2dd4bf"],
  ["#101a2c", "#1e2f4f", "#5b8def"],
  ["#0b1220", "#2a2416", "#f0b75a"],
  ["#0d1626", "#0f3b3a", "#e8a33d"],
  ["#111827", "#1d2940", "#2dd4bf"],
  ["#0b1220", "#3a2410", "#d98a2b"],
  ["#0c1a2a", "#173a4d", "#38bdf8"],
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
