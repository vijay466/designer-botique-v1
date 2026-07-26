"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search } from "lucide-react";
import { NavLink } from "@/types";
import { cn } from "@/lib/utils";
import { SearchOverlay } from "@/components/layout/search-overlay";

export function Navbar({ links }: { links: NavLink[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "bg-ivory/92 backdrop-blur-md py-4 shadow-[0_1px_0_var(--hairline)]" : "py-6"
        )}
      >
        <nav className="mx-auto flex w-[92%] max-w-[1320px] items-center justify-between">
          <Link
            href="/"
            className={cn(
              "font-display text-2xl tracking-[0.35em] transition-colors duration-500",
              scrolled ? "text-ink" : "text-ivory"
            )}
          >
            ZARI
          </Link>

          <ul className="hidden gap-9 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "group relative text-[13px] uppercase tracking-[0.06em] pb-1 transition-colors duration-500",
                    scrolled ? "text-ink-soft" : "text-ivory"
                  )}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-500 hover:text-gold-soft",
                scrolled ? "text-ink" : "text-ivory"
              )}
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <Link
              href="/appointment"
              className={cn(
                "hidden md:inline-block font-eyebrow text-[12px] uppercase tracking-[0.1em] border px-6 py-2.5 transition-all duration-300 hover:bg-gold hover:border-gold hover:text-ink",
                scrolled ? "border-ink text-ink" : "border-ivory text-ivory"
              )}
            >
              Book Appointment
            </Link>

            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="md:hidden"
            >
              <Menu className={cn("h-6 w-6", scrolled ? "text-ink" : "text-ivory")} />
            </button>
          </div>
        </nav>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-ink"
          >
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute right-6 top-6"
            >
              <X className="h-6 w-6 text-ivory" />
            </button>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-3xl text-ivory"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/appointment"
              onClick={() => setOpen(false)}
              className="mt-4 font-eyebrow text-xs uppercase tracking-[0.1em] bg-gold text-ink px-7 py-3.5"
            >
              Book Appointment
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
