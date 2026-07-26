import { Collection } from "@/types";
import { unsplash, photo } from "@/lib/images";

// Local, CMS-shaped data. Swapping this for Sanity/Payload/Strapi later
// means changing the repository implementation, not any consuming component.
export const collections: Collection[] = [
  {
    id: "col-1",
    slug: "bridal-trousseau",
    name: "Bridal Trousseau",
    tagline: "Layered lehengas & hand-set zardozi for the main event.",
    description:
      "Our most elaborate edit — heavily hand-embroidered lehengas, dupattas and matching trousseau pieces, each built around a single bride's story.",
    heroImage: {
      id: "img-col-1",
      url: unsplash(photo.bridalPortrait, { w: 1200, h: 1500 }),
      alt: "Bridal trousseau textile swatch in ivory and gold",
      type: "image",
      width: 800,
      height: 600,
    },
    order: 1,
    featured: true,
  },
  {
    id: "col-2",
    slug: "reception-edit",
    name: "The Reception Edit",
    tagline: "Sculpted gowns and fluid drapes for the night after.",
    description:
      "Modern silhouettes — structured gowns, pre-draped sarees and fitted sharara sets designed for the reception floor.",
    heroImage: {
      id: "img-col-2",
      url: unsplash(photo.receptionGown, { w: 1200, h: 1500 }),
      alt: "Reception wear textile swatch in deep ink",
      type: "image",
      width: 800,
      height: 600,
    },
    order: 2,
    featured: true,
  },
  {
    id: "col-3",
    slug: "festive-wear",
    name: "Festive Wear",
    tagline: "Kurtas & sets for every celebration in between.",
    description:
      "Easy, elegant pieces for mehendis, sangeets and festivals — comfortable enough to dance in, detailed enough to photograph.",
    heroImage: {
      id: "img-col-3",
      url: unsplash(photo.festiveHenna, { w: 1200, h: 1500 }),
      alt: "Festive wear textile swatch",
      type: "image",
      width: 800,
      height: 600,
    },
    order: 3,
    featured: true,
  },
  {
    id: "col-4",
    slug: "heirloom-sarees",
    name: "Heirloom Sarees",
    tagline: "Handloom weaves finished with vintage zari borders.",
    description:
      "Handloom sarees sourced from six weaving clusters, finished in-house with restored antique zari borders.",
    heroImage: {
      id: "img-col-4",
      url: unsplash(photo.saree, { w: 1200, h: 1500 }),
      alt: "Heirloom saree textile swatch",
      type: "image",
      width: 800,
      height: 600,
    },
    order: 4,
    featured: true,
  },
  {
    id: "col-5",
    slug: "kids-collection",
    name: "Little ZARI",
    tagline: "Miniature couture for the smallest members of the party.",
    description:
      "Scaled-down couture for children — same hand-finishing, softer fabrics, sized for movement and play.",
    heroImage: {
      id: "img-col-5",
      url: unsplash(photo.boutiqueInterior, { w: 1200, h: 1500 }),
      alt: "Kids collection textile swatch",
      type: "image",
      width: 800,
      height: 600,
    },
    order: 5,
    featured: false,
  },
];
