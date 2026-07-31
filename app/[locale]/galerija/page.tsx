import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { getGalleryItems } from "@/lib/sanity/fetch";
import { pickLocalized } from "@/lib/sanity/localize";
import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/seo/site-config";
import { routing } from "@/i18n/routing";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: t("galleryTitle"),
    description: t("galleryDescription"),
    alternates: {
      canonical: `${siteConfig.url}/${locale}/galerija`,
      languages: Object.fromEntries(
        routing.locales.map((code) => [
          code,
          `${siteConfig.url}/${code}/galerija`,
        ]),
      ),
    },
  };
}

export default async function GalleryPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  setRequestLocale(localeParam);
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("gallery");
  const items = await getGalleryItems();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-wide sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-3 max-w-2xl text-[var(--color-muted)]">{t("supporting")}</p>

      {items.length === 0 ? (
        <p className="mt-12 text-[var(--color-muted)]">{t("empty")}</p>
      ) : (
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li
              key={item._id}
              className="aspect-[4/3] bg-[var(--color-surface)] p-4 text-sm text-[var(--color-muted)]"
            >
              {pickLocalized(item.title, locale) || "—"}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
