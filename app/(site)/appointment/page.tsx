import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/shared/reveal";
import { AppointmentForm } from "@/components/appointment/appointment-form";

export const metadata: Metadata = {
  title: "Book an Appointment — ZARI",
  description: "Book a private consultation at the ZARI atelier, or submit your measurements online.",
};

export default function AppointmentPage() {
  return (
    <>
      <PageHeader
        eyebrow="Book Your Appointment"
        title="Let's begin with a conversation."
        copy="Visit our Jubilee Hills atelier, or start with your measurements online. A design consultant will confirm your slot within 24 hours."
      />
      <section className="py-[min(12vh,120px)]">
        <div className="mx-auto w-[92%] max-w-[720px]">
          <Reveal className="bg-[linear-gradient(160deg,#241c16,#0f0c0a)] p-[min(6vw,50px)] text-ivory">
            <AppointmentForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
