import "server-only";
import { revalidatePath } from "next/cache";

/**
 * Refresh every public page after an admin content change.
 *
 * Public pages are rendered under the internal `/[locale]` segment (cached as
 * `/fa/...`), so path-based calls like `revalidatePath("/portfolio")` never
 * matched and edits stayed invisible in production. A single change can also
 * surface on many pages (home sections, listings, related items, sitemap),
 * so purge the whole site; pages regenerate on their next request.
 */
export function revalidatePublicSite() {
  revalidatePath("/", "layout");
}
