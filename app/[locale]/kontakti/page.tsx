import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/forms/ContactForm";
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
    title: t("contactTitle"),
    description: t("contactDescription"),
    alternates: {
      canonical: `${siteConfig.url}/${locale}/kontakti`,
      languages: Object.fromEntries(
        routing.locales.map((code) => [
          code,
          `${siteConfig.url}/${code}/kontakti`,
        ]),
      ),
    },
  };
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-wide sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-3 text-[var(--color-muted)]">{t("supporting")}</p>

        <dl className="mt-10 space-y-4 text-sm">
          <div>
            <dt className="font-semibold text-[var(--color-fg)]">{t("phone")}</dt>
            <dd>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="text-[var(--color-muted)] hover:text-[var(--color-accent)]"
              >
                {siteConfig.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--color-fg)]">{t("email")}</dt>
            <dd>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-[var(--color-muted)] hover:text-[var(--color-accent)]"
              >
                {siteConfig.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-[var(--color-fg)]">{t("address")}</dt>
            <dd className="text-steel">
              {siteConfig.address.addressLocality}, Latvija
            </dd>
          </div>
        </dl>

        <div className="mt-10 aspect-[16/10] overflow-hidden bg-[var(--color-surface)]">
          <iframe
            title={t("mapTitle")}
            src={siteConfig.googleMapsEmbedUrl}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>

      <div className="relative">
        <ContactForm />
      </div>
    </section>
  );
}
