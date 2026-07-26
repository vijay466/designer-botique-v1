import type { Metadata } from "next";
import { contentService } from "@/lib/services/catalog-service";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal, RevealImage } from "@/components/shared/reveal";
import { Swatch } from "@/components/shared/swatch";
import { BehindTheScenes } from "@/components/home/behind-the-scenes";
import { unsplash, photo } from "@/lib/images";

export const metadata: Metadata = {
  title: "About — ZARI",
  description: "The story, philosophy and craftsmanship behind ZARI's couture atelier.",
};

export default async function AboutPage() {
  const craft = await contentService.getCraftHighlights();

  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="Built on a single loom, seventeen years ago."
        copy="ZARI began as a two-person embroidery table in Hyderabad's old city. Today the same principles — hand-work, patience, and one bride at a time — still run the atelier."
      />

      <section className="py-[min(12vh,120px)]">
        <div className="mx-auto w-[92%] max-w-[1320px] grid grid-cols-1 items-center gap-14 md:grid-cols-2">
          <RevealImage>
            <Swatch src={unsplash(photo.atelierDesigner, { w: 900, h: 1150 })} alt="ZARI atelier founder" aspect="tall" />
          </RevealImage>
          <Reveal delay={0.1}>
            <div className="eyebrow">Our Philosophy</div>
            <h2 className="mt-3 font-display font-medium text-[clamp(28px,3.6vw,42px)] leading-[1.2]">
              Clothing that outlives the occasion it was made for.
            </h2>
            <div className="mt-5 flex flex-col gap-4 text-[15px] leading-[1.8] text-ink-soft">
              <p>
                Every ZARI piece begins as a conversation, not a catalogue page. We meet each client
                in person — understanding the story of the day, the fabric they&rsquo;ve inherited,
                the silhouette they&rsquo;re nervous to ask for.
              </p>
              <p>
                From there, our in-house team of embroiderers, tailors and finishers — many of whom
                have worked together for over a decade — build the piece entirely under one roof.
                Nothing is outsourced. Every stitch is accountable to someone whose name we know.
              </p>
              <p>
                We believe the best luxury is quiet: fabric that falls correctly, embroidery that
                photographs honestly, and a fit that needs no adjusting on the day itself.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <BehindTheScenes items={craft} />
    </>
  );
}
