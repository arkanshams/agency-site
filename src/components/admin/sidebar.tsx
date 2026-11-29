"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Inbox,
  FileText,
  Wrench,
  Briefcase,
  Star,
  HelpCircle,
  Images,
  Mail,
  Settings,
  Activity,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/site/logo";

const nav = [
  { title: "داشبورد", href: "/admin", icon: LayoutDashboard, exact: true },
  { title: "پیام‌ها", href: "/admin/messages", icon: Inbox },
  { title: "مقالات", href: "/admin/posts", icon: FileText },
  { title: "خدمات", href: "/admin/services", icon: Wrench },
  { title: "نمونه‌کارها", href: "/admin/projects", icon: Briefcase },
  { title: "نظرات مشتریان", href: "/admin/testimonials", icon: Star },
  { title: "سؤالات متداول", href: "/admin/faqs", icon: HelpCircle },
  { title: "کتابخانه رسانه", href: "/admin/media", icon: Images },
  { title: "خبرنامه", href: "/admin/newsletter", icon: Mail },
  { title: "گزارش فعالیت", href: "/admin/activity", icon: Activity },
  { title: "تنظیمات", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const content = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Logo />
        <button
          onClick={() => setOpen(false)}
          className="grid h-9 w-9 place-items-center rounded-lg hover:bg-muted lg:hidden"
          aria-label="بستن"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "gradient-brand text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <Icon className="h-[18px] w-[18px]" />
              {item.title}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <ExternalLink className="h-[18px] w-[18px]" />
          مشاهده‌ی سایت
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile trigger */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 end-5 z-40 grid h-12 w-12 place-items-center rounded-full gradient-brand text-primary-foreground shadow-soft-lg lg:hidden"
        aria-label="منوی مدیریت"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 end-0 z-30 hidden w-64 border-s border-border bg-card lg:block">
        {content}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 end-0 w-72 border-s border-border bg-card">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
