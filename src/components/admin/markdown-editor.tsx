"use client";

import { useState } from "react";
import { Eye, Pencil } from "lucide-react";
import { Markdown } from "@/components/site/markdown";
import { cn } from "@/lib/utils";

export function MarkdownEditor({
  name,
  defaultValue = "",
  rows = 18,
}: {
  name: string;
  defaultValue?: string;
  rows?: number;
}) {
  const [value, setValue] = useState(defaultValue);
  const [tab, setTab] = useState<"write" | "preview">("write");

  return (
    <div className="overflow-hidden rounded-xl border border-input">
      <div className="flex items-center gap-1 border-b border-border bg-muted/40 p-2">
        {(["write", "preview"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              tab === t
                ? "bg-card text-foreground shadow-soft"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t === "write" ? (
              <Pencil className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
            {t === "write" ? "نوشتن" : "پیش‌نمایش"}
          </button>
        ))}
        <span className="ms-auto pe-2 text-xs text-muted-foreground">
          پشتیبانی از Markdown
        </span>
      </div>

      {tab === "write" ? (
        <textarea
          name={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={rows}
          dir="rtl"
          className="w-full resize-y bg-background px-4 py-3 font-mono text-sm leading-7 outline-none"
          placeholder="محتوای مقاله را با Markdown بنویسید…"
        />
      ) : (
        <>
          <textarea name={name} value={value} readOnly hidden />
          <div className="min-h-[20rem] bg-background px-5 py-4">
            {value.trim() ? (
              <Markdown content={value} />
            ) : (
              <p className="text-sm text-muted-foreground">
                چیزی برای پیش‌نمایش نیست.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
