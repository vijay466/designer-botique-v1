import { JourneyStep } from "@/types";
import { SectionHead } from "@/components/shared/section-head";
import { Reveal } from "@/components/shared/reveal";

export function BridalJourney({ steps }: { steps: JourneyStep[] }) {
  return (
    <section id="bridal" className="bg-blush py-[min(14vh,140px)]">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <SectionHead
          eyebrow="The Bridal Journey"
          heading="From first sketch to the walk down the aisle."
          copy="A guided, unhurried process — typically spanning 10 to 16 weeks, start to finish."
        />
        <div className="relative">
          <div className="absolute left-0 right-0 top-[9px] hidden h-px bg-hairline md:block" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-11 sm:grid-cols-4 md:grid-cols-8">
            {steps.map((step, i) => (
              <Reveal key={step.id} delay={(i % 4) * 0.05}>
                <div className="relative z-10 mb-5 h-4 w-4 rounded-full border-[1.5px] border-gold bg-blush">
                  <span className="absolute inset-[4px] rounded-full bg-gold" />
                </div>
                <div className="eyebrow !text-ink-soft">{String(step.order).padStart(2, "0")}</div>
                <h4 className="mt-2 font-display text-[19px]">{step.title}</h4>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
