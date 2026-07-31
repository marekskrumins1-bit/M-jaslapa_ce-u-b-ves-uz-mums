import { sanityClient } from "@/lib/sanity/client";
import { galleryQuery, projectsQuery } from "@/lib/sanity/queries";
import type { GalleryItem, ProjectListItem } from "@/lib/sanity/types";

export async function getProjects(): Promise<ProjectListItem[]> {
  if (!sanityClient) return [];
  try {
    return await sanityClient.fetch<ProjectListItem[]>(projectsQuery);
  } catch (error) {
    console.error("Failed to fetch projects", error);
    return [];
  }
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  if (!sanityClient) return [];
  try {
    return await sanityClient.fetch<GalleryItem[]>(galleryQuery);
  } catch (error) {
    console.error("Failed to fetch gallery", error);
    return [];
  }
}
