"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, X, Phone, Send } from "lucide-react";

export function FloatingContact({
  phone,
  telegram,
  whatsapp,
}: {
  phone: string;
  telegram: string;
  whatsapp: string;
}) {
  const [open, setOpen] = useState(false);

  const actions = [
    {
      label: "واتساپ",
      href: whatsapp,
      color: "bg-[#25D366]",
      icon: MessageCircle,
      external: true,
    },
    {
      label: "تلگرام",
      href: telegram,
      color: "bg-[#229ED9]",
      icon: Send,
      external: true,
    },
    {
      label: "تماس",
      href: `tel:${phone}`,
      color: "bg-primary",
      icon: Phone,
      external: false,
    },
  ];

  return (
    <div className="fixed bottom-5 start-5 z-50 flex flex-col items-start gap-3">
      <AnimatePresence>
        {open &&
          actions.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.a
                key={a.label}
                href={a.href}
                target={a.external ? "_blank" : undefined}
                rel={a.external ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.8 }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-center gap-3 rounded-full ${a.color} py-2.5 pe-5 ps-2.5 text-sm font-medium text-white shadow-soft-lg`}
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-white/20">
                  <Icon className="h-4 w-4" />
                </span>
                {a.label}
              </motion.a>
            );
          })}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="راه‌های ارتباطی"
        aria-expanded={open}
        className="grid h-14 w-14 place-items-center rounded-full gradient-brand text-primary-foreground shadow-soft-lg transition-transform hover:scale-105"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "close" : "open"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {open ? (
              <X className="h-6 w-6" />
            ) : (
              <MessageCircle className="h-6 w-6" />
            )}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
