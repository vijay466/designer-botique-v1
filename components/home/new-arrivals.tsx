"use client";

import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/types";
import { SectionHead } from "@/components/shared/section-head";
import { Swatch } from "@/components/shared/swatch";
import { useCallback } from "react";

export function NewArrivals({ products }: { products: Product[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", dragFree: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-[min(14vh,140px)] pt-0">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Just Arrived" heading="New Arrivals" copy="Fresh off the atelier floor — browse this week's edit." />
          <div className="mb-16 flex gap-3">
            <button
              onClick={scrollPrev}
              aria-label="Previous"
              className="flex h-10 w-10 items-center justify-center border border-ink/15 transition hover:border-gold"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center border border-ink/15 transition hover:border-gold"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {products.map((p) => (
              <Link
                key={p.id}
                href={`/products/${p.slug}`}
                className="group w-[240px] shrink-0 sm:w-[280px]"
              >
                <Swatch src={p.gallery[0].url} alt={p.gallery[0].alt} aspect="tall" className="transition-transform duration-500 group-hover:scale-[1.02]" />
                <h4 className="mt-4 font-display text-[21px]">{p.name}</h4>
                <div className="mt-1 font-eyebrow text-[13px] tracking-[0.05em] text-rose">{p.priceLabel}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
