import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { serviceKeys, serviceMedia } from "@/lib/services";
import { siteConfig } from "@/lib/seo/site-config";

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
          {serviceKeys.map((key) => {
            const media = serviceMedia[key];

            return (
              <li key={key} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden border border-steel/20 bg-chalk transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_16px_40px_rgba(18,20,22,0.12)]">
                  <div className="relative aspect-[16/10] overflow-hidden bg-asphalt">
                    <Image
                      src={media.src}
                      alt={t(`items.${key}.imageAlt`)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                      style={{ objectPosition: media.objectPosition }}
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent"
                      aria-hidden
                    />
                    <span
                      className="absolute bottom-0 left-0 h-1 w-12 bg-accent transition-all duration-300 group-hover:w-20"
                      aria-hidden
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="font-display text-xl font-bold tracking-wide text-ink">
                      {t(`items.${key}.title`)}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-steel sm:text-[0.95rem]">
                      {t(`items.${key}.description`)}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
