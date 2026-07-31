import createImageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import { getEnv } from "@/lib/env";

const env = getEnv();

const builder =
  env.NEXT_PUBLIC_SANITY_PROJECT_ID && env.NEXT_PUBLIC_SANITY_DATASET
    ? createImageUrlBuilder({
        projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
        dataset: env.NEXT_PUBLIC_SANITY_DATASET,
      })
    : null;

export function urlForImage(source: SanityImageSource) {
  if (!builder) {
    throw new Error("Sanity is not configured");
  }
  return builder.image(source);
}
