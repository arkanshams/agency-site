"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useRouter } from "@/i18n/navigation";

export function BlogSearch({ initial = "" }: { initial?: string }) {
  const [q, setQ] = useState(initial);
  const router = useRouter();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push(q.trim() ? `/blog?q=${encodeURIComponent(q.trim())}` : "/blog");
  }

  return (
    <form onSubmit={onSubmit} className="relative">
      <Search className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="جست‌وجو در مقالات…"
        className="h-12 w-full rounded-xl border border-input bg-card ps-11 pe-4 text-sm outline-none transition-colors focus:border-primary"
      />
    </form>
  );
}
