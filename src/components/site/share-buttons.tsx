"use client";

import { useState } from "react";
import { Send, Link2, Check, MessageCircle } from "lucide-react";

export function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;

  const shares = [
    {
      label: "تلگرام",
      href: `https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`,
      icon: Send,
    },
    {
      label: "واتساپ",
      href: `https://wa.me/?text=${enc(title + " " + url)}`,
      icon: MessageCircle,
    },
    {
      label: "توییتر",
      href: `https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`,
      icon: Send,
    },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="me-1 text-sm text-muted-foreground">اشتراک‌گذاری:</span>
      {shares.map((s) => {
        const Icon = s.icon;
        return (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            <Icon className="h-4 w-4" />
          </a>
        );
      })}
      <button
        onClick={copy}
        aria-label="کپی لینک"
        className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
      >
        {copied ? (
          <Check className="h-4 w-4 text-success" />
        ) : (
          <Link2 className="h-4 w-4" />
        )}
      </button>
    </div>
  );
}
