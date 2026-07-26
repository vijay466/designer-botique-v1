import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, CalendarCheck } from "lucide-react";
import { catalogService } from "@/lib/services/catalog-service";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductCard } from "@/components/product/product-card";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/shared/reveal";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = await catalogService.getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await catalogService.getProduct(slug);
  if (!product) return {};
  return { title: `${product.name} — ZARI`, description: product.description };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await catalogService.getProduct(slug);
  if (!product) notFound();

  const collection = await catalogService.getCollection(product.collectionSlug);
  const related = (await catalogService.getProductsByCollection(product.collectionSlug))
    .filter((p) => p.slug !== slug)
    .slice(0, 4);
  const waHref = `https://wa.me/919000000000?text=${encodeURIComponent(
    `Hi ZARI, I'd like to enquire about the ${product.name}.`
  )}`;

  return (
    <section className="pt-[140px] pb-28 lg:pb-[min(14vh,140px)]">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <div className="mb-8 flex flex-wrap items-center gap-2 text-[12px] uppercase tracking-[0.08em] text-ink-soft">
          <Link href="/collections" className="hover:text-rose">Collections</Link>
          <span>/</span>
          {collection && (
            <>
              <Link href={`/collections/${collection.slug}`} className="hover:text-rose">{collection.name}</Link>
              <span>/</span>
            </>
          )}
          <span className="text-ink">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
          <Reveal>
            <ProductGallery gallery={product.gallery} />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mb-3 flex flex-wrap gap-2">
              {product.isNewArrival && <Badge variant="gold">New Arrival</Badge>}
              {product.isBestSeller && <Badge variant="dark">Best Seller</Badge>}
              <Badge variant="outline">{product.occasion}</Badge>
            </div>
            <h1 className="font-display text-[clamp(32px,4vw,48px)] font-medium leading-[1.1]">
              {product.name}
            </h1>
            <div className="mt-3 font-eyebrow text-[15px] tracking-[0.04em] text-rose">{product.priceLabel}</div>

            <p className="mt-6 max-w-[54ch] text-[15px] leading-[1.8] text-ink-soft">{product.description}</p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-y border-hairline py-6">
              <div>
                <div className="eyebrow">Fabric</div>
                <div className="mt-1.5 font-display text-lg">{product.fabric}</div>
              </div>
              <div>
                <div className="eyebrow">Category</div>
                <div className="mt-1.5 font-display text-lg">{product.category}</div>
              </div>
              <div className="col-span-2">
                <div className="eyebrow">Colours</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <span key={c} className="border border-ink/15 px-3 py-1.5 text-[12px] text-ink-soft">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="eyebrow">Customization</div>
              <p className="mt-2 max-w-[54ch] text-[14px] leading-[1.75] text-ink-soft">
                {product.customizationNotes}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/appointment"
                className="inline-flex items-center gap-2 bg-gold px-7 py-4 font-eyebrow text-[12px] uppercase tracking-[0.1em] text-ink transition-all hover:-translate-y-0.5 hover:bg-gold-soft"
              >
                <CalendarCheck className="h-4 w-4" /> Book Appointment
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink/25 px-7 py-4 font-eyebrow text-[12px] uppercase tracking-[0.1em] text-ink transition-all hover:-translate-y-0.5 hover:border-gold hover:text-rose"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
              </a>
            </div>
          </Reveal>
        </div>

        {related.length > 0 && (
          <div className="mt-24 border-t border-hairline pt-14">
            <h2 className="font-display text-2xl mb-8">You may also like</h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky mobile CTA — inline buttons above scroll out of view quickly on small screens */}
      <div className="fixed inset-x-0 bottom-0 z-[80] flex gap-2.5 border-t border-ink/10 bg-ivory/95 p-3 backdrop-blur-md pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden">
        <Link
          href="/appointment"
          className="flex flex-1 items-center justify-center gap-2 bg-gold py-3.5 font-eyebrow text-[11.5px] uppercase tracking-[0.08em] text-ink"
        >
          <CalendarCheck className="h-4 w-4" /> Book Appointment
        </Link>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 border border-ink/25 py-3.5 font-eyebrow text-[11.5px] uppercase tracking-[0.08em] text-ink"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
      </div>
    </section>
  );
}
