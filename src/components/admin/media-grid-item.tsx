"use client";

import { useState } from "react";
import { Copy, Check, Trash2, Save } from "lucide-react";

interface MediaLite {
  id: string;
  url: string;
  alt: string | null;
  mime: string | null;
  size: number | null;
  width: number | null;
  height: number | null;
}

function humanSize(bytes: number | null): string {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function MediaGridItem({
  media,
  updateAlt,
  remove,
}: {
  media: MediaLite;
  updateAlt: (formData: FormData) => void | Promise<void>;
  remove: () => void | Promise<void>;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      const full = `${window.location.origin}${media.url}`;
      await navigator.clipboard.writeText(full);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <div className="relative aspect-video bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={media.url}
          alt={media.alt || ""}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span dir="ltr">
            {media.width && media.height
              ? `${media.width}×${media.height}`
              : media.mime?.split("/")[1]?.toUpperCase() || "فایل"}
          </span>
          <span dir="ltr">{humanSize(media.size)}</span>
        </div>

        <form action={updateAlt} className="flex gap-2">
          <input
            name="alt"
            defaultValue={media.alt || ""}
            placeholder="متن جایگزین (alt) برای سئو"
            className="h-9 w-full rounded-lg border border-input bg-background px-3 text-xs outline-none focus:border-primary"
          />
          <button
            type="submit"
            title="ذخیره alt"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-muted"
          >
            <Save className="h-4 w-4" />
          </button>
        </form>

        <div className="flex items-center gap-2">
          <button
            onClick={copy}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border text-xs font-medium transition-colors hover:bg-muted"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-success" /> کپی شد
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" /> کپی لینک
              </>
            )}
          </button>
          <form
            action={remove}
            onSubmit={(e) => {
              if (!confirm("این فایل حذف شود؟")) e.preventDefault();
            }}
          >
            <button
              type="submit"
              title="حذف"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border text-danger transition-colors hover:bg-danger/10"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
