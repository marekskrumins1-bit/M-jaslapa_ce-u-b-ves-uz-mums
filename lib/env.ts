import { z } from "zod";

/** Treat blank env values as unset so placeholders stay valid. */
function emptyToUndefined(value: unknown) {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
}

const optionalUrl = z.preprocess(emptyToUndefined, z.string().url().optional());
const optionalString = z.preprocess(
  emptyToUndefined,
  z.string().min(1).optional(),
);
const optionalEmail = z.preprocess(
  emptyToUndefined,
  z.string().email().optional(),
);

const envSchema = z.object({
  NEXT_PUBLIC_SITE_URL: optionalUrl,
  NEXT_PUBLIC_SANITY_PROJECT_ID: optionalString,
  NEXT_PUBLIC_SANITY_DATASET: optionalString,
  NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL: optionalUrl,
  SANITY_API_VERSION: optionalString,
  RESEND_API_KEY: optionalString,
  CONTACT_TO_EMAIL: optionalEmail,
  CONTACT_FROM_EMAIL: optionalString,
});

export type PublicEnv = z.infer<typeof envSchema>;

export function getEnv(): PublicEnv {
  const parsed = envSchema.safeParse({
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
    NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL,
    SANITY_API_VERSION: process.env.SANITY_API_VERSION,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  });

  if (!parsed.success) {
    console.error("Invalid environment variables", parsed.error.flatten());
    return {};
  }

  return parsed.data;
}
