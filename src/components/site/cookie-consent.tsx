"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Cookie, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { getConsent, setConsent } from "@/lib/consent";

export function CookieConsent() {
  const t = useTranslations("consent");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show only if the visitor hasn't chosen yet. Delay a touch to avoid
    // competing with the hero for first attention.
    if (getConsent() === null) {
      const id = setTimeout(() => setVisible(true), 900);
      return () => clearTimeout(id);
    }
  }, []);

  function choose(value: "accepted" | "declined") {
    setConsent(value);
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-live="polite"
          aria-label={t("title")}
          className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-lg sm:inset-x-auto sm:end-6 sm:bottom-6"
        >
          <div className="glass rounded-2xl border border-border p-5 shadow-soft-lg">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <Cookie className="h-5 w-5" />
              </span>
              <div className="flex-1">
                <h2 className="text-sm font-bold">{t("title")}</h2>
                <p className="mt-1 text-xs leading-6 text-muted-foreground">
                  {t("description")}
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <button
                    onClick={() => choose("accepted")}
                    className="btn-shine inline-flex h-9 items-center justify-center rounded-full gradient-brand px-5 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                  >
                    {t("accept")}
                  </button>
                  <button
                    onClick={() => choose("declined")}
                    className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-card px-5 text-xs font-medium transition-colors hover:bg-muted"
                  >
                    {t("decline")}
                  </button>
                </div>
              </div>
              <button
                onClick={() => choose("declined")}
                aria-label={t("decline")}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
