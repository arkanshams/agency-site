import { getTranslations } from "next-intl/server";

// Industries served. Deliberately not client names: real client logos should
// only appear here once those clients have agreed to be listed.
const industries = [
  "فروشگاه‌های اینترنتی",
  "کلینیک‌ها و مراکز درمانی",
  "شرکت‌های بازرگانی",
  "آژانس‌های املاک",
  "آموزشگاه‌ها",
  "استارتاپ‌ها",
  "رستوران‌ها و کافه‌ها",
  "شرکت‌های پخش و توزیع",
];

export async function Logos() {
  const t = await getTranslations("logos");
  return (
    <section className="border-y border-border bg-surface py-10">
      <div className="container-page">
        <p className="mb-8 text-center text-sm text-muted-foreground">
          {t("title")}
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee-rtl gap-12">
            {[...industries, ...industries].map((name, i) => (
              <div
                key={i}
                className="flex items-center gap-2 whitespace-nowrap text-base font-semibold text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary/70" aria-hidden />
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
