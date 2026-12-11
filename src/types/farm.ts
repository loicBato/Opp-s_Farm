export type StaticPageRoute =
  | '/'
  | '/cultures'
  | '/elevage'
  | '/stages'
  | '/candidature-stage'
  | '/candidature-confirmee'
  | '/a-propos'
  | '/contact'
  | '/mentions-legales';

export type PageRoute = StaticPageRoute | `/produit/${string}`;

export type ProductDepartment = 'cultures' | 'elevage';

export type ProductIllustrationKind =
  | 'papaya'
  | 'sweet-banana'
  | 'plantain'
  | 'onion'
  | 'beetroot'
  | 'peppers'
  | 'chives'
  | 'chicken'
  | 'pig'
  | 'eggs'
  | 'guinea-fowl'
  | 'goat'
  | 'rabbit'
  | 'goat-milk';

export interface FarmProduct {
  id: string;
  department: ProductDepartment;
  category: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  priceLabel: string;
  packaging: string;
  availability: string;
  practice: string;
  illustration: ProductIllustrationKind;
  featuredImage: string;
  photoUrl?: string;
  galleryImages?: string[];
  featured?: boolean;
}

export interface InternshipTrack {
  id: string;
  title: string;
  duration: string;
  profiles: string;
  conditions: string;
  missions: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  organization: string;
  context: string;
  quote: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: string;
  src: string;
  alt: string;
}
