"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HomepageContent, HeroSlide } from "@/types";

const AUTOPLAY_MS = 6500;

export function Hero({
  content,
  slides,
}: {
  content: HomepageContent;
  slides: HeroSlide[];
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selected, setSelected] = useState(0);

  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  // Autoplay — pauses politely for reduced-motion users.
  useEffect(() => {
    if (!emblaApi) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => emblaApi.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [emblaApi]);

  const active = slides[selected] ?? slides[0];

  return (
    <section className="relative h-[82svh] min-h-[440px] max-h-[760px] overflow-hidden bg-ink">
      <div className="h-full" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, i) => (
            <div key={slide.id} className="relative h-full w-full shrink-0 grow-0 basis-full overflow-hidden">
              <div
                className={`absolute inset-0 ${
                  i === selected ? "animate-[heroKenBurns_9s_ease-out_forwards]" : ""
                }`}
              >
                <Image
                  src={slide.image.url}
                  alt={slide.image.alt}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cinematic scrim — legible type over any photograph */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(13,10,8,.55)_0%,rgba(13,10,8,.25)_38%,rgba(13,10,8,.55)_78%,rgba(13,10,8,.85)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(100deg,rgba(13,10,8,.65)_0%,transparent_55%)]" />

      <div className="relative z-10 flex h-full w-[92%] max-w-[1320px] mx-auto flex-col justify-end pb-[min(11vh,104px)] pt-[120px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eyebrow mb-5 !text-gold-soft">{active.eyebrow}</div>
            <h1 className="font-display italic font-medium text-ivory max-w-[16ch] text-[clamp(34px,7vw,96px)] leading-[1.05] -tracking-[0.01em]">
              {active.headline}
            </h1>
            <p className="mt-6 max-w-[42ch] text-[15px] md:text-[18px] leading-[1.7] text-[#e5dccc]">
              {active.subline}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href={content.heroPrimaryCta.href}
            className="rounded-[2px] bg-gold px-8 py-4 font-eyebrow text-[12px] uppercase tracking-[0.1em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-soft"
          >
            {content.heroPrimaryCta.label}
          </Link>
          <Link
            href={content.heroSecondaryCta.href}
            className="rounded-[2px] border border-ivory/50 px-8 py-4 font-eyebrow text-[12px] uppercase tracking-[0.1em] text-ivory transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold-soft"
          >
            {content.heroSecondaryCta.label}
          </Link>
        </div>

        {/* Slide controls */}
        <div className="mt-12 flex items-center gap-6">
          <div className="flex gap-2.5">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                onClick={() => scrollTo(i)}
                aria-label={`Go to slide ${i + 1}: ${slide.headline}`}
                aria-current={i === selected}
                className="group relative h-[3px] w-9 overflow-hidden bg-ivory/25 sm:w-12"
              >
                <span
                  className={`absolute inset-y-0 left-0 bg-gold transition-all duration-500 ${
                    i === selected ? "w-full" : "w-0 group-hover:w-1/3"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="hidden gap-2 sm:flex">
            <button
              onClick={scrollPrev}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:border-gold hover:text-gold-soft"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:border-gold hover:text-gold-soft"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-10 right-[min(6vw,60px)] z-10 hidden items-center gap-3.5 [writing-mode:vertical-rl] text-[11px] uppercase tracking-[0.25em] text-[#e5dccc] md:flex">
        Scroll to explore
        <span className="w-px bg-gradient-to-b from-gold to-transparent" style={{ height: 52 }} />
      </div>
    </section>
  );
}
