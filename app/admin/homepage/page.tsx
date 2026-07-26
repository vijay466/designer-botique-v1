import { contentService } from "@/lib/services/catalog-service";
import { HomepageEditor } from "@/components/admin/homepage-editor";

export default async function AdminHomepagePage() {
  const homepage = await contentService.getHomepage();
  return <HomepageEditor initial={homepage} />;
}
