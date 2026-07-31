import { defineRouting } from "next-intl/routing";

export const locales = ["lv", "en", "ru"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "lv",
  localePrefix: "always",
});
