"use client";

import { LogOut } from "lucide-react";
import { logoutAction } from "@/lib/actions/auth";

export function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-danger/40 hover:text-danger"
      >
        <LogOut className="h-4 w-4" />
        <span className="hidden sm:inline">خروج</span>
      </button>
    </form>
  );
}
