import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

/** Temporary high-quality stock photo — replace with a BAUWER site photo later. */
const HERO_IMAGE_SRC =
  "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg";

export async function Hero() {
  const t = await getTranslations("hero");

  return (
    <section className="relative isolate flex min-h-[min(100svh,52rem)] items-end overflow-hidden bg-ink sm:min-h-[calc(100svh-4.25rem)]">
      <Image
        src={HERO_IMAGE_SRC}
        alt={t("imageAlt")}
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_40%]"
      />

      {/* Layered overlays for contrast across breakpoints */}
      <div className="absolute inset-0 bg-ink/50" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/20"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/55 to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-site animate-fade-up px-4 pb-16 pt-24 sm:px-6 sm:pb-24 lg:pb-28">
        <p className="font-display text-sm font-bold uppercase tracking-[0.28em] text-accent sm:text-base">
          {t("brand")}
        </p>

        <h1 className="mt-4 max-w-3xl font-display text-display-xl text-chalk drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]">
          {t("headline")}
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
          {t("supporting")}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
          <Link
            href="/kontakti"
            className="inline-flex min-h-12 items-center justify-center bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-ink shadow-[0_10px_30px_rgba(232,146,26,0.28)] transition hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("ctaPrimary")}
          </Link>
          <Link
            href="/projekti"
            className="inline-flex min-h-12 items-center justify-center border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-bold uppercase tracking-[0.14em] text-chalk backdrop-blur-sm transition hover:border-accent hover:bg-white/10 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("ctaSecondary")}
          </Link>
        </div>
      </div>
    </section>
  );
}
