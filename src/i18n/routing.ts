import { defineRouting } from "next-intl/routing";

// Persian-only site. next-intl is kept as the UI string catalog
// (messages/fa.json) — there is a single locale and it never appears in URLs.
export const routing = defineRouting({
  locales: ["fa"],
  defaultLocale: "fa",
  localePrefix: "never",
  localeDetection: false,
  // No locale cookie needed with a single locale.
  localeCookie: false,
});

export type Locale = (typeof routing.locales)[number];
