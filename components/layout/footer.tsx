import Link from "next/link";
import { NavLink } from "@/types";

interface FooterProps {
  explore: NavLink[];
  visit: NavLink[];
  follow: NavLink[];
}

export function Footer({ explore, visit, follow }: FooterProps) {
  return (
    <footer className="bg-ink text-[#cdc0ac]">
      <div className="mx-auto w-[92%] max-w-[1320px] py-20 md:py-24">
        <div className="grid grid-cols-1 gap-12 border-b border-gold/15 pb-14 md:grid-cols-[1.6fr_1fr_1fr_1.2fr] md:gap-12">
          <div>
            <div className="font-display text-3xl tracking-[0.3em] text-ivory">ZARI</div>
            <p className="mt-5 max-w-[32ch] text-[13.5px] leading-[1.8]">
              A couture atelier for bridal and occasion wear, handcrafted in Hyderabad since 2009.
            </p>
            <form className="mt-5 flex max-w-sm border-b border-ivory/25 pb-2.5">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-transparent text-[13px] text-ivory outline-none placeholder:text-[#8c8074]"
              />
              <button type="submit" className="font-eyebrow text-[12px] text-gold-soft tracking-[0.05em]">
                Subscribe →
              </button>
            </form>
          </div>

          <FooterCol title="Explore" links={explore} />
          <FooterCol title="Visit" links={visit} />
          <FooterCol title="Follow" links={follow} />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-[12px] text-[#8c8074]">
          <span>© 2026 ZARI Couture. All rights reserved.</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h5 className="font-eyebrow text-[11px] tracking-[0.15em] uppercase text-gold-soft mb-4">
        {title}
      </h5>
      <div className="flex flex-col gap-3">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="text-sm transition-colors hover:text-gold-soft">
            {l.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
