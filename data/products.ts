import { Product } from "@/types";
import { unsplash, photo } from "@/lib/images";

const img = (id: string, photoId: string, alt: string, opts?: { w?: number; h?: number }) => ({
  id,
  url: unsplash(photoId, { w: opts?.w ?? 1000, h: opts?.h ?? 1250 }),
  alt,
  type: "image" as const,
  width: 1000,
  height: 1250,
});

export const products: Product[] = [
  {
    id: "p-1",
    slug: "meherzi-lehenga",
    name: "The Meherzi Lehenga",
    collectionSlug: "bridal-trousseau",
    category: "Lehenga",
    occasion: "Bridal",
    fabric: "Raw Silk",
    colors: ["Champagne Gold", "Rani Pink", "Ivory"],
    description:
      "A four-panel raw silk lehenga hand-embroidered in zardozi and dabka, paired with a hand-scalloped dupatta. Roughly 320 hours of embroidery per piece.",
    customizationNotes:
      "Available in all sizes with made-to-measure fitting. Colourway, border weight and embroidery density can be adjusted at consultation.",
    gallery: [
      img("p1-1", photo.bridalPortrait, "Meherzi Lehenga front drape"),
      img("p1-2", photo.embroideryThread, "Meherzi Lehenga embroidery detail", { w: 1000, h: 1000 }),
      img("p1-3", photo.atelierDesigner, "Meherzi Lehenga zardozi close-up", { w: 1000, h: 1000 }),
    ],
    isNewArrival: true,
    isBestSeller: true,
    priceLabel: "On Enquiry",
  },
  {
    id: "p-2",
    slug: "champa-silk-saree",
    name: "Champa Silk Saree",
    collectionSlug: "heirloom-sarees",
    category: "Saree",
    occasion: "Bridal",
    fabric: "Silk",
    colors: ["Deep Maroon", "Champagne Gold"],
    description:
      "Handloom silk from our Kanchi weaving cluster, finished with a restored vintage zari border and hand-tasselled pallu.",
    customizationNotes:
      "Blouse sold separately, made-to-measure. Pre-draping and pinning service available for the wedding day.",
    gallery: [
      img("p2-1", photo.saree, "Champa Silk Saree drape"),
      img("p2-2", photo.embroideryThread, "Champa Silk Saree border detail", { w: 1000, h: 1000 }),
    ],
    isNewArrival: true,
    isBestSeller: false,
    priceLabel: "On Enquiry",
  },
  {
    id: "p-3",
    slug: "noor-reception-gown",
    name: "Noor Reception Gown",
    collectionSlug: "reception-edit",
    category: "Gown",
    occasion: "Reception",
    fabric: "Organza",
    colors: ["Ink Black", "Rose Gold"],
    description:
      "A structured organza gown with a hand-boned bodice and a cascading, hand-pleated train. Designed for the reception spotlight.",
    customizationNotes:
      "Train length and neckline can be customised. Available with detachable cape.",
    gallery: [
      img("p3-1", photo.receptionGown, "Noor Reception Gown front"),
      img("p3-2", photo.receptionGown, "Noor Reception Gown train detail", { w: 1000, h: 1000 }),
      img("p3-3", photo.atelierDesigner, "Noor Reception Gown bodice construction", { w: 1000, h: 1000 }),
    ],
    isNewArrival: true,
    isBestSeller: true,
    priceLabel: "On Enquiry",
  },
  {
    id: "p-4",
    slug: "ashiyana-sharara-set",
    name: "Ashiyana Sharara Set",
    collectionSlug: "festive-wear",
    category: "Sharara Set",
    occasion: "Festive",
    fabric: "Chiffon",
    colors: ["Emerald", "Ivory", "Blush"],
    description:
      "A flowing chiffon sharara set with mirror-work and gota detailing — light enough to dance in through a full sangeet night.",
    customizationNotes: "Sold as a set; kurta and sharara can be resized independently.",
    gallery: [
      img("p4-1", photo.festiveHenna, "Ashiyana Sharara Set full look"),
      img("p4-2", photo.festiveHenna, "Ashiyana Sharara Set mirror-work detail", { w: 1000, h: 1000 }),
    ],
    isNewArrival: true,
    isBestSeller: false,
    priceLabel: "On Enquiry",
  },
  {
    id: "p-5",
    slug: "rehmat-bridal-dupatta",
    name: "Rehmat Bridal Dupatta",
    collectionSlug: "bridal-trousseau",
    category: "Dupatta",
    occasion: "Bridal",
    fabric: "Net",
    colors: ["Ivory", "Champagne Gold"],
    description:
      "A hand-scalloped net dupatta with a continuous zari border, designed to be worn across multiple trousseau pieces.",
    customizationNotes: "Border width and tassel length adjustable.",
    gallery: [
      img("p5-1", photo.bridalPortrait, "Rehmat Bridal Dupatta drape", { w: 1000, h: 1000 }),
      img("p5-2", photo.embroideryThread, "Rehmat Bridal Dupatta border detail", { w: 1000, h: 1000 }),
    ],
    isNewArrival: true,
    isBestSeller: false,
    priceLabel: "On Enquiry",
  },
  {
    id: "p-6",
    slug: "anaya-party-kurta-set",
    name: "Anaya Party Kurta Set",
    collectionSlug: "festive-wear",
    category: "Kurta Set",
    occasion: "Party",
    fabric: "Cotton Silk",
    colors: ["Teal", "Mustard"],
    description:
      "A relaxed straight-cut kurta set in cotton silk with hand block accents — festive without being formal.",
    customizationNotes: "Available in standard sizing; alterations included.",
    gallery: [
      img("p6-1", photo.festiveHenna, "Anaya Party Kurta Set"),
      img("p6-2", photo.boutiqueInterior, "Anaya Party Kurta Set detail", { w: 1000, h: 1000 }),
    ],
    isNewArrival: false,
    isBestSeller: true,
    priceLabel: "On Enquiry",
  },
  {
    id: "p-7",
    slug: "little-zari-anarkali",
    name: "Little ZARI Anarkali",
    collectionSlug: "kids-collection",
    category: "Anarkali",
    occasion: "Festive",
    fabric: "Georgette",
    colors: ["Blush", "Ivory"],
    description:
      "A softer, lighter anarkali built for children — same hand-finishing as our adult couture, scaled for movement and play.",
    customizationNotes: "Sizes 2–12 years, made-to-measure on request.",
    gallery: [
      img("p7-1", photo.boutiqueInterior, "Little ZARI Anarkali"),
      img("p7-2", photo.embroideryThread, "Little ZARI Anarkali detail", { w: 1000, h: 1000 }),
    ],
    isNewArrival: false,
    isBestSeller: false,
    priceLabel: "On Enquiry",
  },
  {
    id: "p-8",
    slug: "vasansi-reception-saree",
    name: "Vasansi Reception Saree",
    collectionSlug: "reception-edit",
    category: "Saree",
    occasion: "Reception",
    fabric: "Velvet",
    colors: ["Deep Ink", "Rose Gold"],
    description:
      "A pre-draped velvet saree gown with a sculpted pallu, built for a single dramatic entrance.",
    customizationNotes: "Pre-stitched to your measurements; no draping required on the day.",
    gallery: [
      img("p8-1", photo.receptionGown, "Vasansi Reception Saree"),
      img("p8-2", photo.saree, "Vasansi Reception Saree detail", { w: 1000, h: 1000 }),
    ],
    isNewArrival: false,
    isBestSeller: true,
    priceLabel: "On Enquiry",
  },
];
