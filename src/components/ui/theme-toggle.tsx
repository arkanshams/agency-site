"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

// The source of truth is the `dark` class on <html> (set pre-hydration by
// themeScript). Subscribe to it so every toggle instance stays in sync.
const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}
const getDark = () => document.documentElement.classList.contains("dark");
// Server snapshot: unknown → render the neutral (moon) icon.
const getServerDark = () => false;

export function ThemeToggle({ className }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, getDark, getServerDark);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    listeners.forEach((l) => l());
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "روشن‌کردن حالت روز" : "روشن‌کردن حالت شب"}
      className={
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted " +
        (className ?? "")
      }
    >
      {dark ? (
        <Sun className="h-5 w-5" strokeWidth={1.75} />
      ) : (
        <Moon className="h-5 w-5" strokeWidth={1.75} />
      )}
    </button>
  );
}

/** Inline script string that applies the saved/system theme before hydration. */
export const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    var d = t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', d);
  } catch (e) {}
})();
`;
