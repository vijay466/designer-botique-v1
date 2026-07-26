"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X, Clock, TrendingUp, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import { cn } from "@/lib/utils";

const RECENT_KEY = "zari-recent-searches";
const POPULAR_SEARCHES = ["Bridal Lehenga", "Reception Gown", "Heirloom Saree", "Festive Sets"];

function useDebounced<T>(value: T, delay = 200): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function highlight(text: string, query: string) {
  if (!query.trim()) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-gold/40 text-ink">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounced(query, 180);
  const [isSearching, setIsSearching] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 80);
      try {
        const stored = JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]");
        if (Array.isArray(stored)) setRecent(stored);
      } catch {
        setRecent([]);
      }
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Brief loading state so the UI never feels like it's silently doing nothing.
  useEffect(() => {
    if (!query.trim()) {
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    const id = setTimeout(() => setIsSearching(false), 220);
    return () => clearTimeout(id);
  }, [query]);

  const categories = useMemo(() => Array.from(new Set(products.map((p) => p.category))), []);

  const results = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    if (!q) return { products: [], collections: [], categories: [] };
    return {
      products: products
        .filter((p) => `${p.name} ${p.category} ${p.occasion} ${p.fabric}`.toLowerCase().includes(q))
        .slice(0, 6),
      collections: collections.filter((c) => `${c.name} ${c.tagline}`.toLowerCase().includes(q)).slice(0, 3),
      categories: categories.filter((c) => c.toLowerCase().includes(q)).slice(0, 4),
    };
  }, [debouncedQuery, categories]);

  const hasQuery = debouncedQuery.trim().length > 0;
  const hasResults = results.products.length + results.collections.length + results.categories.length > 0;

  const commitSearch = (term: string) => {
    if (!term.trim()) return;
    try {
      const next = [term, ...recent.filter((r) => r.toLowerCase() !== term.toLowerCase())].slice(0, 5);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      setRecent(next);
    } catch {
      // storage unavailable — non-critical
    }
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[300] transition-opacity duration-300",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      )}
      role="dialog"
      aria-modal="true"
      aria-label="Search"
    >
      <div className="absolute inset-0 bg-ink/92 backdrop-blur-md" onClick={onClose} />

      <div
        className={cn(
          "relative z-10 mx-auto flex h-full w-[92%] max-w-[820px] flex-col pt-[max(24px,env(safe-area-inset-top))] transition-transform duration-400 ease-out",
          open ? "translate-y-0" : "-translate-y-4"
        )}
      >
        <div className="flex items-center gap-4 border-b border-ivory/15 pb-5 pt-6">
          <Search className="h-5 w-5 shrink-0 text-gold-soft" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") commitSearch(query);
            }}
            placeholder="Search lehengas, sarees, gowns, occasions..."
            className="flex-1 bg-transparent font-display text-[22px] text-ivory placeholder:text-ivory/40 outline-none sm:text-[28px]"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-ivory transition hover:border-gold hover:text-gold-soft"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-8">
          {!hasQuery && (
            <div className="flex flex-col gap-9">
              {recent.length > 0 && (
                <div>
                  <div className="mb-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/50">
                    <Clock className="h-3.5 w-3.5" /> Recent Searches
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {recent.map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="rounded-full border border-ivory/20 px-4 py-2 text-[13px] text-ivory/80 transition hover:border-gold hover:text-gold-soft"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="mb-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/50">
                  <TrendingUp className="h-3.5 w-3.5" /> Popular Searches
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {POPULAR_SEARCHES.map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="rounded-full bg-ivory/10 px-4 py-2 text-[13px] text-ivory/85 transition hover:bg-gold hover:text-ink"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-4 text-[11px] uppercase tracking-[0.2em] text-ivory/50">Browse Collections</div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {collections.slice(0, 6).map((c) => (
                    <Link
                      key={c.id}
                      href={`/collections/${c.slug}`}
                      onClick={onClose}
                      className="group relative aspect-[4/5] overflow-hidden"
                    >
                      <Image
                        src={c.heroImage.url}
                        alt={c.heroImage.alt}
                        fill
                        sizes="200px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                      <span className="absolute bottom-3 left-3 font-eyebrow text-[11px] uppercase tracking-[0.08em] text-ivory">
                        {c.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

          {hasQuery && isSearching && (
            <div className="flex items-center gap-3 py-16 justify-center text-ivory/60">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/30 border-t-gold" />
              Searching…
            </div>
          )}

          {hasQuery && !isSearching && !hasResults && (
            <div className="flex flex-col items-center gap-2 py-16 text-center text-ivory/60">
              <p className="font-display text-xl text-ivory">No pieces found for &ldquo;{debouncedQuery}&rdquo;</p>
              <p className="text-[13.5px]">Try a category, fabric, or occasion — like &ldquo;silk&rdquo; or &ldquo;festive&rdquo;.</p>
            </div>
          )}

          {hasQuery && !isSearching && hasResults && (
            <div className="flex flex-col gap-9">
              {results.collections.length > 0 && (
                <div>
                  <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-ivory/50">Collections</div>
                  <div className="flex flex-col gap-1">
                    {results.collections.map((c) => (
                      <Link
                        key={c.id}
                        href={`/collections/${c.slug}`}
                        onClick={() => {
                          commitSearch(query);
                          onClose();
                        }}
                        className="group flex items-center justify-between rounded-md px-3 py-3 transition hover:bg-ivory/5"
                      >
                        <span className="font-display text-lg text-ivory">{highlight(c.name, debouncedQuery)}</span>
                        <ArrowRight className="h-4 w-4 text-ivory/40 transition group-hover:translate-x-1 group-hover:text-gold-soft" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.categories.length > 0 && (
                <div>
                  <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-ivory/50">Categories</div>
                  <div className="flex flex-wrap gap-2.5">
                    {results.categories.map((cat) => (
                      <Link
                        key={cat}
                        href={`/products?category=${encodeURIComponent(cat)}`}
                        onClick={() => {
                          commitSearch(query);
                          onClose();
                        }}
                        className="rounded-full border border-ivory/20 px-4 py-2 text-[13px] text-ivory/80 transition hover:border-gold hover:text-gold-soft"
                      >
                        {highlight(cat, debouncedQuery)}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {results.products.length > 0 && (
                <div>
                  <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-ivory/50">Products</div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {results.products.map((p) => (
                      <Link
                        key={p.id}
                        href={`/products/${p.slug}`}
                        onClick={() => {
                          commitSearch(query);
                          onClose();
                        }}
                        className="group"
                      >
                        <div className="relative aspect-[3/4] overflow-hidden">
                          <Image
                            src={p.gallery[0].url}
                            alt={p.gallery[0].alt}
                            fill
                            sizes="200px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <p className="mt-2 text-[13.5px] text-ivory">{highlight(p.name, debouncedQuery)}</p>
                        <p className="text-[11px] uppercase tracking-[0.06em] text-ivory/50">{p.occasion} · {p.fabric}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
