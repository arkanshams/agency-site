import { getTranslations } from "next-intl/server";

const clients = [
  "آرتاد",
  "کلینیک همراه",
  "گروه نوین",
  "فروشگاه بازار",
  "املاک ملک‌یاب",
  "بازرگانی رصد",
  "آموزشگاه آینده",
  "استارتاپ پیوند",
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
            {[...clients, ...clients].map((name, i) => (
              <div
                key={i}
                className="flex items-center gap-2 whitespace-nowrap text-lg font-bold text-muted-foreground/70 transition-colors hover:text-foreground"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-muted text-xs">
                  {name.slice(0, 1)}
                </span>
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
