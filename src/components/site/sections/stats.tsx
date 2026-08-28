import { Briefcase, Users, CalendarClock, Smile } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { getStats } from "@/lib/settings";
import { Counter } from "@/components/ui/counter";
import { Reveal } from "@/components/ui/reveal";

export async function Stats() {
  const [stats, t] = await Promise.all([getStats(), getTranslations("stats")]);

  const items = [
    { icon: Briefcase, value: stats.projects, suffix: "+", label: t("projects") },
    { icon: Users, value: stats.clients, suffix: "+", label: t("clients") },
    { icon: CalendarClock, value: stats.experienceYears, suffix: "", label: t("experience") },
    { icon: Smile, value: stats.satisfaction, suffix: "٪", label: t("satisfaction") },
  ];

  return (
    <section className="py-16">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-border bg-card p-6 shadow-soft md:grid-cols-4 md:p-10">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.label}
                delay={i}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="mb-1 grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <div className="text-3xl font-black md:text-4xl">
                  <Counter value={item.value} suffix={item.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{item.label}</div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
