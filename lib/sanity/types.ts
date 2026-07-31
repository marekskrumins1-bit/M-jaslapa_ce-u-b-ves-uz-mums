export interface LocalizedString {
  lv?: string;
  en?: string;
  ru?: string;
}

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: LocalizedString;
}

export interface ProjectListItem {
  _id: string;
  title: LocalizedString;
  slug: string;
  summary?: LocalizedString;
  location?: string;
  year?: number;
  coverImage?: SanityImage;
}

export interface GalleryItem {
  _id: string;
  title?: LocalizedString;
  image: SanityImage;
}
