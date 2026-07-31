import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { getProjects } from "@/lib/sanity/fetch";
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
    title: t("projectsTitle"),
    description: t("projectsDescription"),
    alternates: {
      canonical: `${siteConfig.url}/${locale}/projekti`,
      languages: Object.fromEntries(
        routing.locales.map((code) => [
          code,
          `${siteConfig.url}/${code}/projekti`,
        ]),
      ),
    },
  };
}

export default async function ProjectsPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  setRequestLocale(localeParam);
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("projects");
  const projects = await getProjects();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-wide sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-3 max-w-2xl text-[var(--color-muted)]">{t("supporting")}</p>

      {projects.length === 0 ? (
        <p className="mt-12 text-[var(--color-muted)]">{t("empty")}</p>
      ) : (
        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {projects.map((project) => (
            <li
              key={project._id}
              className="border-t border-[var(--color-border)] pt-5"
            >
              <h2 className="text-xl font-semibold">
                {pickLocalized(project.title, locale)}
              </h2>
              {project.location || project.year ? (
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {[project.location, project.year].filter(Boolean).join(" · ")}
                </p>
              ) : null}
              {project.summary ? (
                <p className="mt-2 text-[var(--color-muted)]">
                  {pickLocalized(project.summary, locale)}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
