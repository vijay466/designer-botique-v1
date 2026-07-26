import type { Metadata } from "next";
import Link from "next/link";
import { catalogService } from "@/lib/services/catalog-service";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal, RevealImage } from "@/components/shared/reveal";
import { Swatch } from "@/components/shared/swatch";

export const metadata: Metadata = {
  title: "Collections — ZARI",
  description: "Browse ZARI's bridal, reception, festive and heirloom collections.",
};

export default async function CollectionsPage() {
  const collections = await catalogService.getAllCollections();

  return (
    <>
      <PageHeader
        eyebrow="Our Collections"
        title="Every edit, built around an occasion."
        copy="From the bridal trousseau to festive kurtas — explore each collection and the story behind it."
      />
      <section className="py-[min(12vh,120px)]">
        <div className="mx-auto w-[92%] max-w-[1320px]">
          <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
            {collections.map((c, i) => (
              <Reveal key={c.id} delay={(i % 2) * 0.08}>
                <Link href={`/collections/${c.slug}`} className="group block">
                  <RevealImage>
                    <Swatch src={c.heroImage.url} alt={c.heroImage.alt} aspect="landscape" className="transition-transform duration-700 group-hover:scale-[1.03]" />
                  </RevealImage>
                  <div className="pt-5">
                    <h2 className="font-display text-[28px] font-medium">{c.name}</h2>
                    <p className="mt-2 max-w-[46ch] text-[14px] leading-[1.7] text-ink-soft">{c.description}</p>
                    <span className="mt-3 inline-block border-b border-transparent text-[11px] uppercase tracking-[0.15em] text-rose transition-colors group-hover:border-rose">
                      Explore Edit →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
