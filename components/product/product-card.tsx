import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types";
import { Badge } from "@/components/ui/badge";

export function ProductCard({ product }: { product: Product }) {
  const secondary = product.gallery[1];

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={product.gallery[0].url}
          alt={product.gallery[0].alt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover transition-[transform,opacity] duration-500 ${
            secondary ? "group-hover:scale-[1.02] group-hover:opacity-0" : "group-hover:scale-[1.02]"
          }`}
        />
        {secondary && (
          <Image
            src={secondary.url}
            alt={secondary.alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover opacity-0 scale-[1.04] transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        <div className="absolute left-3 top-3 z-10 flex flex-wrap gap-1.5">
          {product.isNewArrival && <Badge variant="gold">New</Badge>}
          {product.isBestSeller && <Badge variant="dark">Best Seller</Badge>}
        </div>
      </div>
      <h4 className="mt-4 font-display text-[21px]">{product.name}</h4>
      <div className="mt-1 flex items-center justify-between">
        <span className="text-[12px] uppercase tracking-[0.08em] text-ink-soft">
          {product.occasion} · {product.fabric}
        </span>
      </div>
      <div className="mt-1 font-eyebrow text-[13px] tracking-[0.05em] text-rose">{product.priceLabel}</div>
    </Link>
  );
}
