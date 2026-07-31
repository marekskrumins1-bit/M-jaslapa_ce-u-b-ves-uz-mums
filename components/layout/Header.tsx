"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { siteConfig } from "@/lib/seo/site-config";

const links = [
  { href: "/", key: "home" as const },
  { href: "/pakalpojumi", key: "services" as const },
  { href: "/projekti", key: "projects" as const },
  { href: "/galerija", key: "gallery" as const },
  { href: "/kontakti", key: "contact" as const },
];

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/95 shadow-header backdrop-blur-md">
      <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="group flex items-center gap-3 shrink-0">
          <span
            className="h-8 w-1 bg-accent transition group-hover:h-9"
            aria-hidden
          />
          <span className="font-display text-2xl font-bold tracking-[0.08em] text-chalk sm:text-[1.65rem]">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 text-[13px] font-semibold uppercase tracking-[0.12em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? "text-accent"
                    : "text-white/75 hover:text-chalk"
                }`}
              >
                {t(link.key)}
                {active ? (
                  <span
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-accent"
                    aria-hidden
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
            className="text-sm font-semibold tracking-wide text-white/80 transition hover:text-accent"
          >
            {siteConfig.phone}
          </a>
          <LocaleSwitcher tone="onDark" />
          <Link
            href="/kontakti"
            className="bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-ink transition hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("contact")}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center text-chalk lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? t("closeMenu") : t("openMenu")}</span>
          <span aria-hidden className="flex flex-col gap-1.5">
            <span
              className={`block h-0.5 w-6 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-6 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-ink-soft px-4 py-5 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block py-3 font-display text-lg font-semibold tracking-[0.06em] text-chalk"
                  onClick={() => setOpen(false)}
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
            <a
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="text-sm font-semibold text-accent"
            >
              {siteConfig.phone}
            </a>
            <LocaleSwitcher tone="onDark" />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
