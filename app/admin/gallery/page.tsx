import { contentService } from "@/lib/services/catalog-service";
import { GalleryManager } from "@/components/admin/gallery-manager";

export default async function AdminGalleryPage() {
  const items = await contentService.getGallery();
  return <GalleryManager initialItems={items} />;
}
