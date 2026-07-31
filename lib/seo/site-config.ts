export const siteConfig = {
  name: "BAUWER",
  legalName: "SIA BAUWER",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+371 28007420",
  email: "info@bauwer.lv",
  address: {
    streetAddress: "",
    addressLocality: "Bauska",
    postalCode: "",
    addressCountry: "LV",
  },
  geo: {
    latitude: 56.4079,
    longitude: 24.1944,
  },
  openingHours: ["Mo-Fr 08:00-17:00"],
  sameAs: [] as string[],
  googleMapsEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ??
    "https://maps.google.com/maps?q=Bauska%2C%20Latvia&t=&z=13&ie=UTF8&iwloc=&output=embed",
} as const;
