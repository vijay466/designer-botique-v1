import {
  Collection,
  Product,
  Testimonial,
  GalleryItem,
  JourneyStep,
  CraftHighlight,
  HomepageContent,
  AppointmentRequest,
  EnquiryRequest,
  ProductFilters,
} from "@/types";

/**
 * Repository pattern: every data-access concern in the app goes through
 * one of these interfaces. Today they're implemented against local
 * TS data (see ./local). Swapping to Sanity, Payload, Strapi, or a
 * Prisma/Postgres/Supabase-backed API later means writing a new class
 * that implements the same interface — no consuming component changes.
 */

export interface CollectionRepository {
  getAll(): Promise<Collection[]>;
  getFeatured(): Promise<Collection[]>;
  getBySlug(slug: string): Promise<Collection | null>;
}

export interface ProductRepository {
  getAll(): Promise<Product[]>;
  getBySlug(slug: string): Promise<Product | null>;
  getByCollection(collectionSlug: string): Promise<Product[]>;
  getNewArrivals(limit?: number): Promise<Product[]>;
  getBestSellers(limit?: number): Promise<Product[]>;
  search(filters: ProductFilters): Promise<Product[]>;
  create(product: Product): Promise<Product>;
  remove(id: string): Promise<void>;
}

export interface TestimonialRepository {
  getAll(): Promise<Testimonial[]>;
}

export interface GalleryRepository {
  getAll(): Promise<GalleryItem[]>;
  save(items: GalleryItem[]): Promise<GalleryItem[]>;
}

export interface ContentRepository {
  getHomepage(): Promise<HomepageContent>;
  saveHomepage(content: HomepageContent): Promise<HomepageContent>;
  getBridalJourney(): Promise<JourneyStep[]>;
  getCraftHighlights(): Promise<CraftHighlight[]>;
}

export interface AppointmentRepository {
  submit(request: AppointmentRequest): Promise<{ id: string; status: "received" }>;
  listAll(): Promise<(AppointmentRequest & { id: string; createdAt: string })[]>;
}

export interface EnquiryRepository {
  submit(enquiry: Omit<EnquiryRequest, "id" | "createdAt">): Promise<EnquiryRequest>;
  listAll(): Promise<EnquiryRequest[]>;
}
