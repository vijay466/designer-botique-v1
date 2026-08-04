import {
  Testimonial,
  GalleryItem,
  JourneyStep,
  CraftHighlight,
  HomepageContent,
  NavLink,
  HeroSlide,
} from "@/types";
import { unsplash, photo } from "@/lib/images";

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    quote:
      "They didn't just tailor a lehenga — they translated my grandmother's saree into something I could wear on my own wedding day.",
    author: "Ananya R.",
    context: "Bridal Trousseau, Mumbai",
    rating: 5,
  },
  {
    id: "t-2",
    quote:
      "Four fittings, zero compromises. The zardozi work alone took our breath away at the final reveal.",
    author: "Kavya & Rohan",
    context: "Reception Edit, Hyderabad",
    rating: 5,
  },
  {
    id: "t-3",
    quote:
      "What stayed with me wasn't the outfit, it was how unhurried the whole process felt — like it was made for exactly one person.",
    author: "Priya M.",
    context: "Festive Wear, Delhi",
    rating: 5,
  },
];

export const galleryItems: GalleryItem[] = [
  //{ id: "g-1", category: "Shoot", height: "lg", media: { id: "gm1", url: unsplash(photo.bridalPortrait, { w: 900, h: 1150 }), alt: "Bridal editorial shoot in rich reds and gold", type: "image" } },
  { id: "g-2", category: "Behind the Scenes", height: "sm", media: { id: "gm2", url: unsplash(photo.atelierDesigner, { w: 900, h: 700 }), alt: "Atelier at work on a new piece", type: "image" } },
  { id: "g-3", category: "Bridal Moment", height: "md", media: { id: "gm3", url: unsplash(photo.saree, { w: 900, h: 950 }), alt: "Bridal moment in a hand-finished saree", type: "image" } },
  { id: "g-4", category: "Shoot", height: "lg", media: { id: "gm4", url: unsplash(photo.receptionGown, { w: 900, h: 1150 }), alt: "Reception editorial shoot", type: "image" } },
  { id: "g-5", category: "Atelier", height: "sm", media: { id: "gm5", url: unsplash(photo.embroideryThread, { w: 900, h: 700 }), alt: "Zardozi embroidery detail", type: "image" } },
  { id: "g-6", category: "Behind the Scenes", height: "md", media: { id: "gm6", url: unsplash(photo.boutiqueInterior, { w: 900, h: 950 }), alt: "Inside the ZARI atelier", type: "image" } },
  { id: "g-7", category: "Bridal Moment", height: "sm", media: { id: "gm7", url: unsplash(photo.festiveHenna, { w: 900, h: 700 }), alt: "Festive bridal moment with henna detailing", type: "image" } },
  { id: "g-8", category: "Shoot", height: "lg", media: { id: "gm8", url: unsplash(photo.bridalPortrait, { w: 900, h: 1150, q: 75 }), alt: "Bridal portrait editorial shoot", type: "image" } },
];

export const bridalJourney: JourneyStep[] = [
  { id: "j-1", order: 1, title: "Consultation", description: "A private conversation about the day, the silhouette, and the story you want the outfit to tell." },
  { id: "j-2", order: 2, title: "Measurements", description: "In-boutique or via our online measurement form, guided by a fitting consultant." },
  { id: "j-3", order: 3, title: "Design Discussion", description: "Sketches, fabric boards and embroidery samples reviewed together before a stitch is cut." },
  { id: "j-4", order: 4, title: "Fabric Selection", description: "Sourced from our weaving partners or your own heirloom fabric, restored and reused." },
  { id: "j-5", order: 5, title: "Tailoring", description: "Cut, embroidered and constructed entirely in-house by our atelier team." },
  { id: "j-6", order: 6, title: "Trial Fitting", description: "A first fitting to adjust fall, drape and embellishment placement." },
  { id: "j-7", order: 7, title: "Final Outfit", description: "A final fitting and quality pass before the piece is pressed and packed." },
  { id: "j-8", order: 8, title: "Your Special Day", description: "Delivered with a touch-up kit and, on request, a day-of draping service." },
];

export const craftHighlights: CraftHighlight[] = [
  { id: "c-1", title: "Zardozi Embroidery", description: "Metal-thread embroidery worked entirely by hand on a wooden frame.", media: { id: "cm1", url: unsplash(photo.embroideryThread, { w: 900, h: 1100 }), alt: "Needle and gold thread mid-embroidery", type: "image" } },
  { id: "c-2", title: "Hand Embellishment", description: "Sequins, beads and mirror-work applied one motif at a time.", media: { id: "cm2", url: unsplash(photo.atelierDesigner, { w: 900, h: 1100 }), alt: "Hand embellishment in progress at the atelier", type: "image" } },
  { id: "c-3", title: "Fabric Selection", description: "Every bolt of silk is hand-checked for weave consistency before cutting.", media: { id: "cm3", url: unsplash(photo.boutiqueInterior, { w: 900, h: 1100 }), alt: "Fabric bolts being reviewed before cutting", type: "image" } },
  { id: "c-4", title: "Final Quality Check", description: "A three-point inspection — thread, fall and finish — before any piece leaves the atelier.", media: { id: "cm4", url: unsplash(photo.receptionGown, { w: 900, h: 1100 }), alt: "Finished garment under final inspection", type: "image" } },
];

export const heroSlides: HeroSlide[] = [
  // {
  //   id: "hero-1",
  //   eyebrow: "Est. Heritage · Handwoven Couture",
  //   headline: "Every thread carries a story worth keeping.",
  //   subline:
  //     "ZARI is a couture atelier for bridal and occasion wear — where centuries-old embroidery meets a quieter, modern silhouette.",
  //   image: { id: "hero-img-1", url: unsplash(photo.bridalPortrait, { w: 2400, h: 1500, q: 85 }), alt: "Bride in rich red and gold bridal wear", type: "image" },
  // },
  {
    id: "hero-2",
    eyebrow: "The Reception Edit",
    headline: "Sculpted silhouettes for the night after.",
    subline:
      "Structured gowns and fluid drapes, built for a single dramatic entrance and finished entirely in-house.",
    image: { id: "hero-img-2", url: unsplash(photo.receptionGown, { w: 2400, h: 1500, q: 85 }), alt: "Model in a structured black evening gown", type: "image" },
  },
  {
    id: "hero-3",
    eyebrow: "Heirloom Sarees",
    headline: "Handloom weaves, finished with vintage zari.",
    subline:
      "Sourced from six weaving clusters and restored in-house — a saree edit built to be handed down.",
    image: { id: "hero-img-3", url: unsplash(photo.saree, { w: 2400, h: 1500, q: 85 }), alt: "Woman draped in a traditional silk saree", type: "image" },
  },
];

export const homepageContent: HomepageContent = {
  heroEyebrow: "Est. Heritage · Handwoven Couture",
  heroHeadline: "Every thread carries a story worth keeping.",
  heroSubline:
    "ZARI is a couture atelier for bridal and occasion wear — where centuries-old embroidery meets a quieter, modern silhouette. Each piece is conceived, fitted and finished by hand.",
  heroPrimaryCta: { label: "Book a Private Consultation", href: "/appointment" },
  heroSecondaryCta: { label: "Explore Collections", href: "/collections" },
  marqueeWords: ["Bridal Couture", "Hand Zardozi", "Heritage Weaves", "Made to Measure"],
  designerQuote:
    "I don't design clothes for a single day. I design the piece your daughter will alter and wear to her own wedding, twenty years from now.",
  designerName: "Meher Kapoor",
  designerTitle: "Founder & Creative Director, ZARI",
};

export const primaryNav: NavLink[] = [
  { label: "Collections", href: "/collections" },
  { label: "Products", href: "/products" },
  { label: "Bridal Journey", href: "/#bridal" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  explore: [
    { label: "Collections", href: "/collections" },
    { label: "Products", href: "/products" },
    { label: "About", href: "/about" },
    { label: "Appointment", href: "/appointment" },
  ] as NavLink[],
  visit: [
    { label: "Road No. 12, Jubilee Hills, Hyderabad", href: "/contact" },
    { label: "+91 90000 00000", href: "tel:+919000000000" },
    { label: "hello@zaricouture.com", href: "mailto:hello@zaricouture.com" },
  ] as NavLink[],
  follow: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
    { label: "WhatsApp", href: "https://wa.me/919000000000" },
  ] as NavLink[],
};
