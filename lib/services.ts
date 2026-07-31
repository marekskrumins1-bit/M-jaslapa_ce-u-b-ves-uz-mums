export type ServiceKey =
  | "asphalt"
  | "paving"
  | "earthworks"
  | "utilities"
  | "snow"
  | "documentation";

/**
 * Photo “icons” for each service.
 * Replace with local files under /public/images/services/{key}.jpg when ready
 * (e.g. "/images/services/asphalt.jpg").
 */
export const serviceMedia: Record<
  ServiceKey,
  { src: string; objectPosition?: string }
> = {
  asphalt: {
    src: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg",
    objectPosition: "center 60%",
  },
  paving: {
    src: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg",
    objectPosition: "center",
  },
  earthworks: {
    src: "https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg",
    objectPosition: "center 40%",
  },
  utilities: {
    src: "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg",
    objectPosition: "center",
  },
  snow: {
    src: "https://images.pexels.com/photos/688660/pexels-photo-688660.jpeg",
    objectPosition: "center 45%",
  },
  documentation: {
    src: "https://images.pexels.com/photos/4792285/pexels-photo-4792285.jpeg",
    objectPosition: "center",
  },
};

export const serviceKeys = Object.keys(serviceMedia) as ServiceKey[];
