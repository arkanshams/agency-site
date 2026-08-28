import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fa", "en"],
  defaultLocale: "fa",
  // fa (default) has no prefix; en is served under /en
  localePrefix: "as-needed",
  // Don't auto-redirect by Accept-Language; "/" is always Persian.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
