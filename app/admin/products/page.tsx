import { catalogService } from "@/lib/services/catalog-service";
import { AdminPageHeader } from "@/components/admin/admin-ui";
import { ProductsTable } from "@/components/admin/products-table";

export default async function AdminProductsPage() {
  const products = await catalogService.getAllProducts();
  return (
    <>
      <AdminPageHeader title="Products" description="Manage the pieces shown across the storefront." />
      <ProductsTable initialProducts={products} />
    </>
  );
}
