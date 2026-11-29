"use client";

import { useState } from "react";
import { Send, Check, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";

export function NewsletterForm() {
  const t = useTranslations("newsletter");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setState(res.ok ? "done" : "error");
      if (res.ok) setEmail("");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-success/10 px-4 py-3 text-sm text-success">
        <Check className="h-4 w-4" /> {t("success")}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <input
        type="email"
        required
        dir="ltr"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={t("placeholder")}
        className="h-11 w-full rounded-xl border border-input bg-card px-4 text-sm text-start outline-none transition-colors focus:border-primary"
      />
      <button
        type="submit"
        disabled={state === "loading"}
        className="grid h-11 w-12 shrink-0 place-items-center rounded-xl gradient-brand text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        aria-label="عضویت در خبرنامه"
      >
        {state === "loading" ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <Send className="h-5 w-5" />
        )}
      </button>
    </form>
  );
}
