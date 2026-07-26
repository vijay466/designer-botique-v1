import { Reveal } from "@/components/shared/reveal";

export function PageHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(160deg,#241c15_0%,#17130f_55%,#0d0a08_100%)] pt-[168px] pb-20 text-ivory">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
        style={{
          backgroundImage:
            "repeating-linear-gradient(115deg, transparent 0 60px, rgba(198,160,92,.5) 60px 61px)",
        }}
      />
      <div className="relative z-10 mx-auto w-[92%] max-w-[1320px]">
        <Reveal>
          <div className="eyebrow !text-gold-soft">{eyebrow}</div>
          <h1 className="mt-4 max-w-[20ch] font-display font-medium text-[clamp(34px,5.4vw,66px)] leading-[1.08]">
            {title}
          </h1>
          {copy && <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.7] text-[#d8cdbe]">{copy}</p>}
        </Reveal>
      </div>
    </section>
  );
}
