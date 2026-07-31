import { groq } from "next-sanity";

export const projectsQuery = groq`
  *[_type == "project"] | order(year desc, _createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    summary,
    location,
    year,
    coverImage
  }
`;

export const galleryQuery = groq`
  *[_type == "galleryImage"] | order(_createdAt desc) {
    _id,
    title,
    image
  }
`;
