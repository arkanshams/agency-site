import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "@/i18n/routing";
import { SESSION_COOKIE, verifySession } from "@/lib/auth/token";

const intlMiddleware = createMiddleware(routing);

export default async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect the admin panel (works under both /admin and /en/admin).
  const adminMatch = pathname.match(/^(\/en)?\/admin(?:\/.*)?$/);
  if (adminMatch) {
    const prefix = adminMatch[1] || "";
    const isLogin = pathname === `${prefix}/admin/login`;
    const session = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);

    if (isLogin && session) {
      return NextResponse.redirect(new URL(`${prefix}/admin`, req.url));
    }
    if (!isLogin && !session) {
      const url = new URL(`${prefix}/admin/login`, req.url);
      url.searchParams.set("from", pathname);
      return NextResponse.redirect(url);
    }
  }

  return intlMiddleware(req);
}

export const config = {
  // Run on everything except API, Next internals, and files with an extension
  // (sitemap.xml, robots.txt, rss.xml, /api/og, favicon.ico, etc.).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
