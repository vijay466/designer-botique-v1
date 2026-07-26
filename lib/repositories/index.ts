import { LocalCollectionRepository, LocalProductRepository } from "./local/local-catalog-repository";
import {
  LocalContentRepository,
  LocalTestimonialRepository,
  LocalGalleryRepository,
} from "./local/local-content-repository";
import {
  LocalAppointmentRepository,
  LocalEnquiryRepository,
} from "./local/local-transaction-repository";

/**
 * Single composition point for data access.
 *
 * Today every repository resolves to a local, in-memory implementation.
 * To connect a real backend later (Supabase/Prisma/Sanity/Payload/Strapi),
 * add a `Remote*Repository` class that implements the matching interface
 * in `./types`, then swap the instance created below — nothing in
 * `/app` or `/components` needs to change.
 */
export const repositories = {
  collections: new LocalCollectionRepository(),
  products: new LocalProductRepository(),
  content: new LocalContentRepository(),
  testimonials: new LocalTestimonialRepository(),
  gallery: new LocalGalleryRepository(),
  appointments: new LocalAppointmentRepository(),
  enquiries: new LocalEnquiryRepository(),
};
