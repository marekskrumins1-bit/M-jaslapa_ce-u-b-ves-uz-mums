import {
  ClipboardCheck,
  Grid3x3,
  Layers,
  Network,
  Shovel,
  Snowflake,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/seo/site-config";

type ServiceKey =
  | "asphalt"
  | "paving"
  | "earthworks"
  | "utilities"
  | "snow"
  | "documentation";

const services: { key: ServiceKey; icon: LucideIcon }[] = [
  { key: "asphalt", icon: Layers },
  { key: "paving", icon: Grid3x3 },
  { key: "earthworks", icon: Shovel },
  { key: "utilities", icon: Network },
  { key: "snow", icon: Snowflake },
  { key: "documentation", icon: ClipboardCheck },
];

export async function ServicesPreview() {
  const t = await getTranslations("services");

  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-site px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-accent">
            {siteConfig.name}
          </p>
          <h2 className="mt-3 font-display text-display-lg text-ink">
            {t("title")}
          </h2>
          <p className="mt-3 text-steel">{t("supporting")}</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map(({ key, icon: Icon }) => (
            <li key={key} className="h-full">
              <article className="group flex h-full flex-col border border-steel/20 bg-chalk p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_16px_40px_rgba(18,20,22,0.12)] sm:p-7">
                <div className="flex h-12 w-12 items-center justify-center border border-accent/25 bg-accent/10 text-accent transition duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                  <Icon className="h-5 w-5" strokeWidth={2} aria-hidden />
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-wide text-ink">
                  {t(`items.${key}.title`)}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-steel sm:text-[0.95rem]">
                  {t(`items.${key}.description`)}
                </p>

                <span
                  className="mt-6 block h-0.5 w-8 bg-accent transition-all duration-300 group-hover:w-14"
                  aria-hidden
                />
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
