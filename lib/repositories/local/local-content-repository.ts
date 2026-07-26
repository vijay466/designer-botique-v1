import { testimonials, galleryItems, bridalJourney, craftHighlights, homepageContent } from "@/data/content";
import {
  ContentRepository,
  TestimonialRepository,
  GalleryRepository,
} from "../types";
import { GalleryItem, HomepageContent } from "@/types";
import { readStore, writeStore } from "@/lib/store/json-store";

const GALLERY_KEY = "gallery";
const HOMEPAGE_KEY = "homepage";

export class LocalTestimonialRepository implements TestimonialRepository {
  async getAll() {
    return testimonials;
  }
}

export class LocalGalleryRepository implements GalleryRepository {
  async getAll(): Promise<GalleryItem[]> {
    return readStore<GalleryItem[]>(GALLERY_KEY, galleryItems);
  }

  async save(items: GalleryItem[]): Promise<GalleryItem[]> {
    return writeStore(GALLERY_KEY, items);
  }
}

export class LocalContentRepository implements ContentRepository {
  async getHomepage(): Promise<HomepageContent> {
    return readStore<HomepageContent>(HOMEPAGE_KEY, homepageContent);
  }

  async saveHomepage(content: HomepageContent): Promise<HomepageContent> {
    return writeStore(HOMEPAGE_KEY, content);
  }

  async getBridalJourney() {
    return [...bridalJourney].sort((a, b) => a.order - b.order);
  }
  async getCraftHighlights() {
    return craftHighlights;
  }
}
