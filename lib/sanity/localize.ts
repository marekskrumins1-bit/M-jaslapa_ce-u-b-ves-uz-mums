import type { Locale } from "@/i18n/routing";
import type { LocalizedString } from "@/lib/sanity/types";

/** Fallback: current locale → lv → en → first available */
export function pickLocalized(
  value: LocalizedString | undefined,
  locale: Locale,
): string {
  if (!value) return "";
  return (
    value[locale] ||
    value.lv ||
    value.en ||
    value.ru ||
    Object.values(value).find(Boolean) ||
    ""
  );
}
