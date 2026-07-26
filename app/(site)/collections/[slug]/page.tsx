import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalogService } from "@/lib/services/catalog-service";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/shared/reveal";
import { ProductCard } from "@/components/product/product-card";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const collections = await catalogService.getAllCollections();
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = await catalogService.getCollection(slug);
  if (!collection) return {};
  return {
    title: `${collection.name} — ZARI`,
    description: collection.description,
  };
}

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const collection = await catalogService.getCollection(slug);
  if (!collection) notFound();

  const products = await catalogService.getProductsByCollection(slug);

  return (
    <>
      <PageHeader eyebrow="Collection" title={collection.name} copy={collection.description} />
      <section className="py-[min(12vh,120px)]">
        <div className="mx-auto w-[92%] max-w-[1320px]">
          {products.length === 0 ? (
            <p className="text-ink-soft">More pieces from this edit are joining the atelier floor soon.</p>
          ) : (
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {products.map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 0.05}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
