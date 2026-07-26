import { collections } from "@/data/collections";
import { products as seedProducts } from "@/data/products";
import { Collection, Product, ProductFilters } from "@/types";
import { CollectionRepository, ProductRepository } from "../types";
import { readStore, writeStore } from "@/lib/store/json-store";

// Simulates network latency so loading states are visible even locally —
// remove/tune when a real API replaces this.
const simulateLatency = (ms = 0) =>
  ms > 0 ? new Promise((resolve) => setTimeout(resolve, ms)) : Promise.resolve();

const PRODUCTS_KEY = "products";
const getProducts = () => readStore<Product[]>(PRODUCTS_KEY, seedProducts);

export class LocalCollectionRepository implements CollectionRepository {
  async getAll(): Promise<Collection[]> {
    await simulateLatency();
    return [...collections].sort((a, b) => a.order - b.order);
  }

  async getFeatured(): Promise<Collection[]> {
    await simulateLatency();
    return collections.filter((c) => c.featured).sort((a, b) => a.order - b.order);
  }

  async getBySlug(slug: string): Promise<Collection | null> {
    await simulateLatency();
    return collections.find((c) => c.slug === slug) ?? null;
  }
}

export class LocalProductRepository implements ProductRepository {
  async getAll(): Promise<Product[]> {
    await simulateLatency();
    return getProducts();
  }

  async getBySlug(slug: string): Promise<Product | null> {
    await simulateLatency();
    const products = await getProducts();
    return products.find((p) => p.slug === slug) ?? null;
  }

  async getByCollection(collectionSlug: string): Promise<Product[]> {
    await simulateLatency();
    const products = await getProducts();
    return products.filter((p) => p.collectionSlug === collectionSlug);
  }

  async getNewArrivals(limit = 6): Promise<Product[]> {
    await simulateLatency();
    const products = await getProducts();
    return products.filter((p) => p.isNewArrival).slice(0, limit);
  }

  async getBestSellers(limit = 6): Promise<Product[]> {
    await simulateLatency();
    const products = await getProducts();
    return products.filter((p) => p.isBestSeller).slice(0, limit);
  }

  async search(filters: ProductFilters): Promise<Product[]> {
    await simulateLatency();
    const products = await getProducts();
    return products.filter((p) => {
      if (
        filters.query &&
        !`${p.name} ${p.category} ${p.description}`
          .toLowerCase()
          .includes(filters.query.toLowerCase())
      )
        return false;
      if (filters.category && p.category !== filters.category) return false;
      if (filters.occasion && p.occasion !== filters.occasion) return false;
      if (filters.fabric && p.fabric !== filters.fabric) return false;
      if (filters.color && !p.colors.includes(filters.color)) return false;
      if (filters.collectionSlug && p.collectionSlug !== filters.collectionSlug) return false;
      return true;
    });
  }

  async create(product: Product): Promise<Product> {
    const products = await getProducts();
    const next = [product, ...products];
    await writeStore(PRODUCTS_KEY, next);
    return product;
  }

  async remove(id: string): Promise<void> {
    const products = await getProducts();
    await writeStore(
      PRODUCTS_KEY,
      products.filter((p) => p.id !== id)
    );
  }
}
