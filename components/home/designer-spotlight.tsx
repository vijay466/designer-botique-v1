import { HomepageContent } from "@/types";
import { Reveal, RevealImage } from "@/components/shared/reveal";
import { Swatch } from "@/components/shared/swatch";
import { unsplash, photo } from "@/lib/images";

export function DesignerSpotlight({ content }: { content: HomepageContent }) {
  return (
    <section id="atelier" className="py-[min(14vh,140px)]">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-[70px]">
          <RevealImage>
            <Swatch
              src={unsplash(photo.atelierDesigner, { w: 900, h: 1150 })}
              alt="Portrait of ZARI's founder and creative director"
              label="Founder & Designer"
              aspect="tall"
            />
          </RevealImage>
          <Reveal>
            <div className="eyebrow">Designer Spotlight</div>
            <blockquote className="mt-4.5 font-display italic font-medium text-[clamp(24px,3vw,38px)] leading-[1.4]">
              &ldquo;{content.designerQuote}&rdquo;
            </blockquote>
            <div className="mt-6 font-eyebrow text-[13px] tracking-[0.04em] text-ink-soft">
              — {content.designerName}, {content.designerTitle}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
