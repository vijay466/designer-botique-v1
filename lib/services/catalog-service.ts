import { repositories } from "@/lib/repositories";
import { ProductFilters, Product, GalleryItem, HomepageContent } from "@/types";

export const catalogService = {
  getFeaturedCollections: () => repositories.collections.getFeatured(),
  getAllCollections: () => repositories.collections.getAll(),
  getCollection: (slug: string) => repositories.collections.getBySlug(slug),
  getNewArrivals: (limit?: number) => repositories.products.getNewArrivals(limit),
  getBestSellers: (limit?: number) => repositories.products.getBestSellers(limit),
  getProduct: (slug: string) => repositories.products.getBySlug(slug),
  getProductsByCollection: (slug: string) => repositories.products.getByCollection(slug),
  getAllProducts: () => repositories.products.getAll(),
  searchProducts: (filters: ProductFilters) => repositories.products.search(filters),
  createProduct: (product: Product) => repositories.products.create(product),
  deleteProduct: (id: string) => repositories.products.remove(id),
};

export const contentService = {
  getHomepage: () => repositories.content.getHomepage(),
  saveHomepage: (content: HomepageContent) => repositories.content.saveHomepage(content),
  getBridalJourney: () => repositories.content.getBridalJourney(),
  getCraftHighlights: () => repositories.content.getCraftHighlights(),
  getTestimonials: () => repositories.testimonials.getAll(),
  getGallery: () => repositories.gallery.getAll(),
  saveGallery: (items: GalleryItem[]) => repositories.gallery.save(items),
};
