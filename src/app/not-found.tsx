import Link from "next/link";
import "./globals.css";

// Global fallback for routes outside any locale. The localized, chrome-wrapped
// 404 lives at app/[locale]/(site)/not-found.tsx.
export default function GlobalNotFound() {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
          <span className="text-7xl font-black gradient-text">۴۰۴</span>
          <h1 className="text-xl font-bold">صفحه پیدا نشد</h1>
          <Link
            href="/"
            className="rounded-full gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            بازگشت به خانه
          </Link>
        </div>
      </body>
    </html>
  );
}
