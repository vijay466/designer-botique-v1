import Link from "next/link";
import { Collection } from "@/types";
import { SectionHead } from "@/components/shared/section-head";
import { RevealImage, Reveal } from "@/components/shared/reveal";
import { Swatch } from "@/components/shared/swatch";

export function FeaturedCollections({ collections }: { collections: Collection[] }) {
  const spans = ["md:col-span-3 md:row-span-1", "md:col-span-3", "md:col-span-2", "md:col-span-2", "md:col-span-2"];
  const aspects: ("tall" | "landscape")[] = ["tall", "tall", "landscape", "landscape", "landscape"];

  return (
    <section id="collections" className="py-[min(14vh,140px)]">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <SectionHead
          eyebrow="Featured Collections"
          heading="Four edits, one philosophy — quiet luxury with a heavy hand of craft."
          copy="Each collection is designed around an occasion, not a season — built to be worn again, generations on."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {collections.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 0.06} className={spans[i] ?? "md:col-span-2"}>
              <Link href={`/collections/${c.slug}`} className="group block">
                <RevealImage className="transition-transform duration-700 group-hover:scale-[1.03]">
                  <Swatch
                    src={c.heroImage.url}
                    alt={c.heroImage.alt}
                    label={c.name}
                    aspect={aspects[i] ?? "landscape"}
                  />
                </RevealImage>
                <div className="pt-4">
                  <h3 className="font-display text-2xl font-medium">{c.name}</h3>
                  <p className="mt-1.5 text-[13px] text-ink-soft">{c.tagline}</p>
                  <span className="mt-2.5 inline-block border-b border-transparent text-[11px] uppercase tracking-[0.15em] text-rose transition-colors group-hover:border-rose">
                    Explore Edit →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
