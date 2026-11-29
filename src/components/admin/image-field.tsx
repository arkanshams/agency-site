"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, X, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const isImage = (v: string) => v.startsWith("/") || /^https?:\/\//.test(v);

async function uploadOne(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/media", { method: "POST", body: fd });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.media?.url) {
    throw new Error(data?.error || "خطا در آپلود تصویر");
  }
  return data.media.url as string;
}

/**
 * Image picker for admin forms. Uploads to the media library
 * (/api/admin/media) and submits the resulting URL(s) through a hidden input:
 * a plain URL for single images, a JSON array for `multiple`.
 */
export function ImageField({
  name,
  defaultValue,
  multiple = false,
  hint,
}: {
  name: string;
  defaultValue?: string | string[] | null;
  multiple?: boolean;
  hint?: string;
}) {
  const initial = (Array.isArray(defaultValue) ? defaultValue : defaultValue ? [defaultValue] : [])
    .filter(isImage);
  const [urls, setUrls] = useState<string[]>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setError(null);
    setBusy(true);
    try {
      const picked = multiple ? Array.from(files) : [files[0]];
      const uploaded: string[] = [];
      for (const f of picked) uploaded.push(await uploadOne(f));
      setUrls((prev) => (multiple ? [...prev, ...uploaded] : uploaded));
    } catch (e) {
      setError(e instanceof Error ? e.message : "خطا در آپلود تصویر");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const value = multiple ? JSON.stringify(urls) : (urls[0] ?? "");
  const showPicker = multiple || urls.length === 0;

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={value} />

      {urls.length > 0 && (
        <div className={cn("grid gap-3", multiple ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1")}>
          {urls.map((u, i) => (
            <div key={u} className="group relative overflow-hidden rounded-xl border border-border bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element -- admin preview of an uploaded file */}
              <img src={u} alt="" className="aspect-[16/10] w-full object-cover" />
              <button
                type="button"
                onClick={() => setUrls((prev) => prev.filter((_, j) => j !== i))}
                className="absolute end-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-danger"
                aria-label="حذف تصویر"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {showPicker && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border bg-background px-4 py-6 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-6 w-6 animate-spin" /> : <ImagePlus className="h-6 w-6" />}
          <span className="font-medium">
            {busy ? "در حال آپلود…" : multiple ? "افزودن تصویر (چند فایل مجاز است)" : "آپلود تصویر"}
          </span>
          <span className="text-xs">{hint ?? "JPG، PNG یا WebP — حداکثر ۵ مگابایت"}</span>
        </button>
      )}
      {!multiple && urls.length > 0 && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="text-xs font-medium text-primary hover:underline disabled:opacity-60"
        >
          {busy ? "در حال آپلود…" : "تعویض تصویر"}
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple={multiple}
        hidden
        onChange={(e) => onFiles(e.target.files)}
      />

      {error && (
        <p role="alert" className="flex items-center gap-1.5 text-xs text-danger">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}
