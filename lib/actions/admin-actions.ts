"use server";

import { revalidatePath } from "next/cache";
import { catalogService, contentService } from "@/lib/services/catalog-service";
import { GalleryItem, HomepageContent, Product } from "@/types";

/**
 * Every admin write goes through one of these, which (1) persists via the
 * repository layer and (2) revalidates the public pages that render that
 * data, so a save in /admin shows up on the live site immediately instead
 * of only living in the admin tab's React state.
 */

export async function saveGalleryAction(items: GalleryItem[]) {
  const saved = await contentService.saveGallery(items);
  revalidatePath("/");
  return saved;
}

export async function saveHomepageAction(content: HomepageContent) {
  const saved = await contentService.saveHomepage(content);
  revalidatePath("/");
  return saved;
}

export async function createProductAction(product: Product) {
  const saved = await catalogService.createProduct(product);
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/collections/${product.collectionSlug}`);
  return saved;
}

export async function deleteProductAction(id: string) {
  await catalogService.deleteProduct(id);
  revalidatePath("/");
  revalidatePath("/products");
}
