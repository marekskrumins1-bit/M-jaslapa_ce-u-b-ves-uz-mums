"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";

const labels: Record<Locale, string> = {
  lv: "LV",
  en: "EN",
  ru: "RU",
};

type LocaleSwitcherProps = {
  tone?: "onDark" | "onLight";
};

export function LocaleSwitcher({ tone = "onDark" }: LocaleSwitcherProps) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const shell =
    tone === "onDark"
      ? "border-white/15 bg-white/5"
      : "border-steel/30 bg-mist";

  return (
    <div
      className={`inline-flex items-center overflow-hidden rounded-sm border ${shell}`}
      role="group"
      aria-label="Language"
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => router.replace(pathname, { locale: code })}
            className={`px-2.5 py-1.5 text-[11px] font-bold tracking-[0.14em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              active
                ? "bg-accent text-ink"
                : tone === "onDark"
                  ? "text-white/70 hover:bg-white/10 hover:text-white"
                  : "text-steel-dark hover:bg-white hover:text-ink"
            }`}
            aria-current={active ? "true" : undefined}
          >
            {labels[code]}
          </button>
        );
      })}
    </div>
  );
}
