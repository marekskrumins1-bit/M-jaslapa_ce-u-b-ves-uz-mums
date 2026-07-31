import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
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
    title: t("servicesTitle"),
    description: t("servicesDescription"),
    alternates: {
      canonical: `${siteConfig.url}/${locale}/pakalpojumi`,
      languages: Object.fromEntries(
        routing.locales.map((code) => [
          code,
          `${siteConfig.url}/${code}/pakalpojumi`,
        ]),
      ),
    },
  };
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <ServicesPreview />
  );
}
