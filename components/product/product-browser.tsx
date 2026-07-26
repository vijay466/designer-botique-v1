"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Collection, Product, ProductSort } from "@/types";
import { ProductCard } from "@/components/product/product-card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

const SORT_LABELS: Record<ProductSort, string> = {
  newest: "Newest",
  popular: "Popular",
  alphabetical: "Alphabetical (A–Z)",
};

export function ProductBrowser({
  products,
  collections = [],
  initialCategory = "",
}: {
  products: Product[];
  collections?: Collection[];
  initialCategory?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>(initialCategory);
  const [occasion, setOccasion] = useState<string>("");
  const [fabric, setFabric] = useState<string>("");
  const [color, setColor] = useState<string>("");
  const [collectionSlug, setCollectionSlug] = useState<string>("");
  const [sort, setSort] = useState<ProductSort>("newest");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const categories = useMemo(() => unique(products.map((p) => p.category)), [products]);
  const occasions = useMemo(() => unique(products.map((p) => p.occasion)), [products]);
  const fabrics = useMemo(() => unique(products.map((p) => p.fabric)), [products]);
  const colors = useMemo(() => unique(products.flatMap((p) => p.colors)), [products]);

  const collectionLabel = (slug: string) => collections.find((c) => c.slug === slug)?.name ?? slug;

  const filtered = useMemo(() => {
    const list = products.filter((p) => {
      if (query && !`${p.name} ${p.category} ${p.description} ${p.fabric} ${p.occasion}`.toLowerCase().includes(query.toLowerCase()))
        return false;
      if (category && p.category !== category) return false;
      if (occasion && p.occasion !== occasion) return false;
      if (fabric && p.fabric !== fabric) return false;
      if (color && !p.colors.includes(color)) return false;
      if (collectionSlug && p.collectionSlug !== collectionSlug) return false;
      return true;
    });

    const sorted = [...list];
    if (sort === "alphabetical") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "popular") {
      sorted.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    } else {
      // "newest" — new arrivals first, preserving catalogue order otherwise.
      sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }
    return sorted;
  }, [products, query, category, occasion, fabric, color, collectionSlug, sort]);

  const activeFilters = useMemo(
    () =>
      [
        collectionSlug && { key: "collection", label: collectionLabel(collectionSlug), clear: () => setCollectionSlug("") },
        category && { key: "category", label: category, clear: () => setCategory("") },
        occasion && { key: "occasion", label: occasion, clear: () => setOccasion("") },
        fabric && { key: "fabric", label: fabric, clear: () => setFabric("") },
        color && { key: "color", label: color, clear: () => setColor("") },
      ].filter(Boolean) as { key: string; label: string; clear: () => void }[],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [collectionSlug, category, occasion, fabric, color, collections]
  );

  const clearAll = () => {
    setCategory("");
    setOccasion("");
    setFabric("");
    setColor("");
    setCollectionSlug("");
  };

  const filterControls = (
    <div className="flex flex-col gap-6">
      {collections.length > 0 && (
        <FilterGroup
          label="Collection"
          value={collectionSlug}
          onChange={setCollectionSlug}
          options={collections.map((c) => c.slug)}
          formatOption={collectionLabel}
        />
      )}
      <FilterGroup label="Category" value={category} onChange={setCategory} options={categories} />
      <FilterGroup label="Occasion" value={occasion} onChange={setOccasion} options={occasions} />
      <FilterGroup label="Fabric" value={fabric} onChange={setFabric} options={fabrics} />
      <FilterGroup label="Color" value={color} onChange={setColor} options={colors} />
      {activeFilters.length > 0 && (
        <button onClick={clearAll} className="self-start text-[11px] uppercase tracking-[0.1em] text-rose underline underline-offset-4">
          Clear filters ({activeFilters.length})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto w-[92%] max-w-[1320px] py-[min(12vh,120px)]">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, fabric, occasion..."
            className="pl-6"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="hidden text-[11px] uppercase tracking-[0.1em] text-ink-soft sm:inline">Sort</span>
            <Select value={sort} onValueChange={(v) => setSort(v as ProductSort)}>
              <SelectTrigger className="w-[168px] border border-ink/15 !border-b px-3 py-2.5">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(SORT_LABELS) as ProductSort[]).map((key) => (
                  <SelectItem key={key} value={key}>
                    {SORT_LABELS[key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <button
            onClick={() => setDrawerOpen(true)}
            className="flex items-center gap-2 border border-ink/15 px-5 py-3 text-[12px] uppercase tracking-[0.08em] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters {activeFilters.length > 0 && `(${activeFilters.length})`}
          </button>
        </div>
      </div>

      {activeFilters.length > 0 && (
        <div className="mb-8 flex flex-wrap gap-2">
          {activeFilters.map((f) => (
            <button
              key={f.key}
              onClick={f.clear}
              className="flex items-center gap-1.5 border border-ink/15 bg-blush/40 px-3 py-1.5 text-[12px] text-ink-soft transition hover:border-rose hover:text-rose"
            >
              {f.label}
              <X className="h-3 w-3" />
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">{filterControls}</aside>

        <div>
          <p className="mb-6 text-[13px] text-ink-soft">{filtered.length} piece{filtered.length !== 1 && "s"}</p>
          {filtered.length === 0 ? (
            <p className="text-ink-soft">No pieces match those filters yet — try clearing one.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile/tablet filters — bottom sheet under 1024px */}
      <div
        className={cn(
          "fixed inset-0 z-[120] transition-all lg:hidden",
          drawerOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className={cn(
            "absolute inset-0 bg-ink/60 transition-opacity duration-300",
            drawerOpen ? "opacity-100" : "opacity-0"
          )}
        />
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-ivory p-6 pb-[max(24px,env(safe-area-inset-bottom))] transition-transform duration-400 ease-out sm:right-0 sm:left-auto sm:top-0 sm:h-full sm:max-h-none sm:w-[86%] sm:max-w-sm sm:rounded-none sm:p-7",
            drawerOpen
              ? "translate-y-0 sm:translate-x-0"
              : "translate-y-full sm:translate-y-0 sm:translate-x-full"
          )}
        >
          <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-ink/15 sm:hidden" />
          <div className="mb-8 flex items-center justify-between">
            <span className="font-display text-xl">Filters</span>
            <button onClick={() => setDrawerOpen(false)} aria-label="Close filters">
              <X className="h-5 w-5" />
            </button>
          </div>
          {filterControls}
          <button
            onClick={() => setDrawerOpen(false)}
            className="mt-10 w-full bg-gold py-3.5 text-[12px] uppercase tracking-[0.1em] text-ink"
          >
            Show {filtered.length} Results
          </button>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  label,
  value,
  onChange,
  options,
  formatOption,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  formatOption?: (v: string) => string;
}) {
  return (
    <div>
      <div className="eyebrow mb-3">{label}</div>
      <div className="flex flex-col gap-2">
        <button
          onClick={() => onChange("")}
          className={cn(
            "text-left text-[13.5px] transition-colors",
            value === "" ? "text-rose" : "text-ink-soft hover:text-ink"
          )}
        >
          All
        </button>
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={cn(
              "text-left text-[13.5px] transition-colors",
              value === opt ? "text-rose" : "text-ink-soft hover:text-ink"
            )}
          >
            {formatOption ? formatOption(opt) : opt}
          </button>
        ))}
      </div>
    </div>
  );
}
