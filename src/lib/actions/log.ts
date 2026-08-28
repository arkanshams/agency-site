import "server-only";
import { prisma } from "@/lib/prisma";

/** Best-effort audit log write. Never throws to the caller. */
export async function logActivity(
  userId: string | null,
  action: string,
  entity: string,
  entityId?: string,
  meta?: Record<string, unknown>
) {
  try {
    await prisma.activityLog.create({
      data: {
        userId,
        action,
        entity,
        entityId,
        meta: meta ? JSON.stringify(meta) : null,
      },
    });
  } catch {
    // swallow — logging must never break the primary action
  }
}
