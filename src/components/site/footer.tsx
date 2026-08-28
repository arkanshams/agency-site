import { Mail, Phone, Send, MapPin } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig, footerNav } from "@/config/site";
import { getContact } from "@/lib/settings";
import { Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";

export async function Footer() {
  const [contact, locale, t, tNav] = await Promise.all([
    getContact(),
    getLocale(),
    getTranslations("footer"),
    getTranslations("nav"),
  ]);
  const year = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en-US", {
    year: "numeric",
  }).format(new Date());

  const colTitles = [t("colServices"), t("colCompany"), t("colResources")];

  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-6">
              <p className="mb-2 text-sm font-semibold">{t("newsletterTitle")}</p>
              <p className="mb-3 text-xs text-muted-foreground">
                {t("newsletterDesc")}
              </p>
              <NewsletterForm />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {footerNav.map((col, i) => (
              <div key={col.title}>
                <h3 className="mb-4 text-sm font-bold">{colTitles[i] ?? col.title}</h3>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {link.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-bold">{t("contactTitle")}</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                  dir="ltr"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone}`}
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  Telegram
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{contact.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {year} {siteConfig.brand} — {t("rights")}
          </p>
          <div className="flex items-center gap-5">
            <Link href="/blog" className="transition-colors hover:text-primary">
              {tNav("blog")}
            </Link>
            <a href="/rss.xml" className="transition-colors hover:text-primary">
              RSS
            </a>
            <a href="/sitemap.xml" className="transition-colors hover:text-primary">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
