import { CraftHighlight } from "@/types";
import { SectionHead } from "@/components/shared/section-head";
import { Reveal, RevealImage } from "@/components/shared/reveal";
import { Swatch } from "@/components/shared/swatch";

export function BehindTheScenes({ items }: { items: CraftHighlight[] }) {
  return (
    <section id="craft" className="py-[min(14vh,140px)]">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <SectionHead
          eyebrow="Behind the Scenes"
          heading="Craft, in every direction."
          copy="Every ZARI piece passes through the same hands, the same table, the same care."
        />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 4) * 0.06}>
              <div className="group relative">
                <RevealImage>
                  <Swatch src={item.media.url} alt={item.media.alt} aspect="square" className="transition-transform duration-700 group-hover:scale-105" />
                </RevealImage>
                <div className="absolute bottom-4 left-4 z-10 text-ivory">
                  <div className="eyebrow !text-gold-soft">{String(i + 1).padStart(2, "0")}</div>
                  <h4 className="mt-1 font-display text-[20px]">{item.title}</h4>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
