import { Link } from "@/i18n/navigation";
import { ArrowLeft, Send } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/reveal";

export async function CTA() {
  const t = await getTranslations("cta");
  return (
    <section className="py-20">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] gradient-brand px-6 py-16 text-center text-white md:px-16 md:py-20">
            {/* decoration */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -top-16 -end-10 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
              <div className="absolute -bottom-16 -start-10 h-56 w-56 rounded-full bg-black/10 blur-3xl" />
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-black leading-tight text-balance md:text-4xl">
                {t("title")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/85 md:text-lg">
                {t("subtitle")}
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="btn-shine inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-white px-8 text-base font-bold text-indigo-700 shadow-soft transition-transform hover:-translate-y-0.5 sm:w-auto"
                >
                  {t("primary")}
                  <ArrowLeft className="h-5 w-5" />
                </Link>
                <a
                  href={siteConfig.contact.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur transition-colors hover:bg-white/20 sm:w-auto"
                >
                  <Send className="h-5 w-5" />
                  {t("telegram")}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
