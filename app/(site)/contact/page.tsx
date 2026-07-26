import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/shared/reveal";
import { ContactForm } from "@/components/shared/contact-form";

export const metadata: Metadata = {
  title: "Contact — ZARI",
  description: "Visit the ZARI atelier in Jubilee Hills, Hyderabad, or reach us by phone, email, or WhatsApp.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Get in Touch" title="Visit the atelier, or start here." />

      <section className="py-[min(12vh,120px)]">
        <div className="mx-auto w-[92%] max-w-[1320px] grid grid-cols-1 gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="aspect-[4/3] w-full overflow-hidden border border-hairline">
              <iframe
                title="ZARI atelier location"
                src="https://www.google.com/maps?q=Jubilee+Hills,Hyderabad&output=embed"
                className="h-full w-full grayscale contrast-125"
                loading="lazy"
              />
            </div>

            <div className="mt-8 flex flex-col gap-5">
              <ContactRow icon={<MapPin className="h-4 w-4" />} label="Road No. 12, Jubilee Hills, Hyderabad, 500033" />
              <ContactRow icon={<Phone className="h-4 w-4" />} label="+91 90000 00000" href="tel:+919000000000" />
              <ContactRow icon={<Mail className="h-4 w-4" />} label="hello@zaricouture.com" href="mailto:hello@zaricouture.com" />
              <ContactRow icon={<MessageCircle className="h-4 w-4" />} label="Chat on WhatsApp" href="https://wa.me/919000000000" />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="eyebrow">Send a Message</div>
            <h2 className="mt-3 mb-7 font-display text-[28px] font-medium">We usually reply within a day.</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

function ContactRow({ icon, label, href }: { icon: React.ReactNode; label: string; href?: string }) {
  const content = (
    <div className="flex items-center gap-3.5 text-[14.5px] text-ink-soft transition-colors hover:text-rose">
      <span className="flex h-9 w-9 items-center justify-center border border-ink/15 text-ink">{icon}</span>
      {label}
    </div>
  );
  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    content
  );
}
