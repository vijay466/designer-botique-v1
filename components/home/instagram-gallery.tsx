import Image from "next/image";
import { Camera } from "lucide-react";
import { GalleryItem } from "@/types";
import { SectionHead } from "@/components/shared/section-head";
import { Reveal } from "@/components/shared/reveal";

const heightPx: Record<GalleryItem["height"], number> = {
  sm: 190,
  md: 240,
  lg: 300,
};

export function InstagramGallery({ items }: { items: GalleryItem[] }) {
  return (
    <section className="py-[min(14vh,140px)]">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <SectionHead
          eyebrow="The Gallery"
          heading="Moments from the atelier & the aisle."
          copy="A running edit of shoots, fittings, and real ZARI weddings."
        />
        <div className="columns-2 gap-5 sm:columns-3 md:columns-4">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 0.05} className="mb-5 break-inside-avoid">
              <div
                className="group relative overflow-hidden"
                style={{ height: heightPx[item.height] }}
              >
                <Image
                  src={item.media.url}
                  alt={item.media.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/30 group-hover:opacity-100">
                  <Camera className="h-6 w-6 text-ivory" strokeWidth={1.4} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
