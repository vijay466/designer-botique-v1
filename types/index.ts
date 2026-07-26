// Central domain types. These model the shape of content regardless of
// where it eventually comes from (local JSON today, a CMS / DB tomorrow).

export type Occasion = "Bridal" | "Reception" | "Festive" | "Party" | "Casual";
export type Fabric =
  | "Silk"
  | "Georgette"
  | "Velvet"
  | "Organza"
  | "Chiffon"
  | "Raw Silk"
  | "Net"
  | "Cotton Silk";

export interface MediaAsset {
  id: string;
  url: string;
  alt: string;
  type: "image" | "video";
  /** Poster/thumbnail for video assets */
  posterUrl?: string;
  width?: number;
  height?: number;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: MediaAsset;
  order: number;
  featured: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  collectionSlug: string;
  category: string;
  occasion: Occasion;
  fabric: Fabric;
  colors: string[];
  description: string;
  customizationNotes: string;
  gallery: MediaAsset[];
  isNewArrival: boolean;
  isBestSeller: boolean;
  priceLabel: string; // "On Enquiry" for a boutique — no fixed e-comm price
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string; // e.g. "Bridal Trousseau, Mumbai"
  rating: number;
}

export interface GalleryItem {
  id: string;
  media: MediaAsset;
  category: "Shoot" | "Behind the Scenes" | "Bridal Moment" | "Atelier";
  height: "sm" | "md" | "lg";
}

export interface JourneyStep {
  id: string;
  order: number;
  title: string;
  description: string;
}

export interface CraftHighlight {
  id: string;
  title: string;
  description: string;
  media: MediaAsset;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subline: string;
  image: MediaAsset;
}

export interface HomepageContent {
  heroEyebrow: string;
  heroHeadline: string;
  heroSubline: string;
  heroPrimaryCta: { label: string; href: string };
  heroSecondaryCta: { label: string; href: string };
  marqueeWords: string[];
  designerQuote: string;
  designerName: string;
  designerTitle: string;
}

export type AppointmentMode = "visit" | "online-measurements";

export interface AppointmentRequest {
  fullName: string;
  phone: string;
  email?: string;
  occasion: Occasion;
  preferredDate: string;
  preferredTime: string;
  budgetRange: string;
  notes?: string;
  mode: AppointmentMode;
  measurements?: MeasurementSubmission;
}

export interface MeasurementSubmission {
  heightCm?: string;
  bustChestCm?: string;
  waistCm?: string;
  hipCm?: string;
  shoulderCm?: string;
  notes?: string;
  inspirationImageName?: string;
}

export interface EnquiryRequest {
  id: string;
  productSlug?: string;
  fullName: string;
  phone: string;
  message: string;
  createdAt: string;
  channel: "whatsapp" | "form";
}

export interface NavLink {
  label: string;
  href: string;
}

export type ProductSort = "newest" | "popular" | "alphabetical";

export interface ProductFilters {
  query?: string;
  category?: string;
  occasion?: Occasion;
  fabric?: Fabric;
  color?: string;
  collectionSlug?: string;
  sort?: ProductSort;
}
