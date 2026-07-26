/**
 * Curated, royalty-free editorial photography (Unsplash License — free for
 * commercial use, no attribution required) used to populate the prototype
 * with real imagery instead of placeholders.
 *
 * `unsplash()` builds a responsive, optimized CDN URL from a photo ID so we
 * only ever request the pixel size we need (see next/image `sizes`).
 * Swap any ID below for a licensed/brand photoshoot asset (or a Vercel Blob
 * URL) later — nothing else in the app needs to change.
 */
export function unsplash(
  id: string,
  opts: { w?: number; h?: number; q?: number } = {}
): string {
  const { w = 1600, h, q = 80 } = opts;
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    q: String(q),
    w: String(w),
  });
  if (h) params.set("h", String(h));
  return `https://images.unsplash.com/photo-${id}?${params.toString()}`;
}

/** Photo IDs grouped by editorial theme. */
export const photo = {
  bridalPortrait: "1742891601435-39de27531cc7", // Indian bride, red & gold, Kolkata
  saree: "1745482036066-5d215ed6b910", // woman in green traditional saree
  receptionGown: "1623957922726-a527735895d8", // structured black gown, editorial portrait
  festiveHenna: "1729603096945-eca230bcb324", // henna-adorned hands, red outfit
  embroideryThread: "1622461962346-a4d6c6ffade5", // needle & thread macro
  atelierDesigner: "1753162657535-0710ef1888df", // designer working in atelier
  boutiqueInterior: "1769107805465-bfd41863f1a0", // minimalist boutique clothing rack
} as const;
