import { Reveal } from "@/components/shared/reveal";
import { AppointmentForm } from "@/components/appointment/appointment-form";

export function AppointmentCta() {
  return (
    <section id="appointment" className="py-[min(14vh,140px)] pt-0">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <Reveal className="grid grid-cols-1 overflow-hidden bg-[linear-gradient(160deg,#241c16,#0f0c0a)] text-ivory md:grid-cols-2">
          <div className="flex flex-col justify-center px-[min(5vw,60px)] py-[min(8vh,80px)]">
            <div className="eyebrow !text-gold-soft">Book Your Appointment</div>
            <h2 className="mt-3.5 mb-5 font-display font-medium text-[clamp(30px,4vw,46px)] leading-[1.15]">
              Let&apos;s begin
              <br />
              with a conversation.
            </h2>
            <p className="max-w-[36ch] text-[14.5px] leading-[1.7] text-[#cdc0ac]">
              Visit our Jubilee Hills atelier, or start with your measurements online. Either way,
              a design consultant will confirm your slot within 24 hours.
            </p>
            <ul className="mt-7 flex flex-col gap-3">
              {[
                "Private, one-on-one consultations",
                "In-house tailoring — no outsourcing",
                "10–16 week bridal timeline, express options available",
              ].map((item) => (
                <li key={item} className="relative pl-5 text-[13.5px] text-[#d8cdbe]">
                  <span className="absolute left-0 top-[9px] h-px w-2.5 bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-gold/20 bg-ivory/[0.03] px-[min(5vw,60px)] py-[min(8vh,80px)] md:border-l md:border-t-0">
            <AppointmentForm compact />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
