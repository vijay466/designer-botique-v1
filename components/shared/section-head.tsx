import { Reveal } from "@/components/shared/reveal";

export function SectionHead({
  eyebrow,
  heading,
  copy,
}: {
  eyebrow: string;
  heading: string;
  copy?: string;
}) {
  return (
    <Reveal className="mb-16 flex flex-wrap items-end justify-between gap-8">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="mt-3 max-w-[14ch] font-display font-medium text-[clamp(30px,4.6vw,54px)] leading-[1.08]">
          {heading}
        </h2>
      </div>
      {copy && <p className="max-w-[34ch] pb-1.5 text-[15px] leading-[1.7] text-ink-soft">{copy}</p>}
    </Reveal>
  );
}
