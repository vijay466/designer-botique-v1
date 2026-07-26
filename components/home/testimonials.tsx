"use client";

import { useState, useEffect } from "react";
import { Testimonial } from "@/types";
import { Reveal } from "@/components/shared/reveal";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % items.length), 6000);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <section className="py-[min(14vh,140px)]">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <Reveal className="relative overflow-hidden bg-ink px-[min(6vw,70px)] py-[min(9vh,90px)] text-ivory">
          <span className="pointer-events-none absolute -top-10 left-8 font-display text-[280px] leading-none text-gold/[0.14]">
            &ldquo;
          </span>

          <div className="relative z-10 mx-auto max-w-[760px] text-center">
            {items.map((t, i) => (
              <div key={t.id} className={i === active ? "block animate-[fadeUp_.8s_ease]" : "hidden"}>
                <p className="font-display italic text-[clamp(20px,2.6vw,30px)] leading-[1.55]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-7 font-eyebrow text-[12px] uppercase tracking-[0.1em] text-gold-soft">
                  {t.author} — {t.context}
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-10 flex justify-center gap-2.5">
            {items.map((t, i) => (
              <button
                key={t.id}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setActive(i)}
                className={`h-2 w-2 rounded-full transition-colors ${
                  i === active ? "bg-gold" : "bg-ivory/30"
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
