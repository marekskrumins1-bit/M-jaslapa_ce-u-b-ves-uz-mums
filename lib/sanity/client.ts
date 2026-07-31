import { createClient } from "next-sanity";
import { getEnv } from "@/lib/env";

const env = getEnv();

export const sanityConfigured = Boolean(
  env.NEXT_PUBLIC_SANITY_PROJECT_ID && env.NEXT_PUBLIC_SANITY_DATASET,
);

export const sanityClient = sanityConfigured
  ? createClient({
      projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
      dataset: env.NEXT_PUBLIC_SANITY_DATASET!,
      apiVersion: env.SANITY_API_VERSION ?? "2025-01-01",
      useCdn: true,
    })
  : null;
