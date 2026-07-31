import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/seo/site-config";

const navLinks = [
  { href: "/", key: "home" as const },
  { href: "/pakalpojumi", key: "services" as const },
  { href: "/projekti", key: "projects" as const },
  { href: "/galerija", key: "gallery" as const },
  { href: "/kontakti", key: "contact" as const },
];

export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tContact = await getTranslations("contact");
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto bg-ink text-chalk">
      <div className="h-1 bg-accent" aria-hidden />

      <div className="mx-auto grid max-w-site gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold tracking-[0.08em]">
            {siteConfig.name}
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
            {t("tagline")}
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            {siteConfig.legalName}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">
            {t("navHeading")}
          </p>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/80 transition hover:text-accent"
                >
                  {tNav(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/45">
            {t("contactHeading")}
          </p>
          <dl className="mt-4 space-y-3 text-sm text-white/80">
            <div>
              <dt className="sr-only">{tContact("phone")}</dt>
              <dd>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                  className="transition hover:text-accent"
                >
                  {siteConfig.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">{tContact("email")}</dt>
              <dd>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="sr-only">{tContact("address")}</dt>
              <dd>
                {siteConfig.address.addressLocality}, Latvija
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-site flex-col gap-2 px-4 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {year} {siteConfig.legalName}. {t("rights")}
          </p>
          <p>{siteConfig.address.addressLocality}, Latvija</p>
        </div>
      </div>
    </footer>
  );
}
