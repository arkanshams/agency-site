import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Locale-aware replacements for next/link + navigation hooks.
// Using these keeps the /en prefix automatically on every link.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
