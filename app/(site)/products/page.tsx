import type { Metadata } from "next";
import { catalogService } from "@/lib/services/catalog-service";
import { PageHeader } from "@/components/shared/page-header";
import { ProductBrowser } from "@/components/product/product-browser";

export const metadata: Metadata = {
  title: "All Products — ZARI",
  description: "Search and filter ZARI's full catalogue by category, occasion, fabric and colour.",
};

interface Props {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const [products, collections] = await Promise.all([
    catalogService.getAllProducts(),
    catalogService.getAllCollections(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="The Full Catalogue"
        title="Search every piece in the atelier."
        copy="Filter by category, occasion, fabric or colour to find exactly what you're picturing."
      />
      <ProductBrowser products={products} collections={collections} initialCategory={category ?? ""} />
    </>
  );
}
