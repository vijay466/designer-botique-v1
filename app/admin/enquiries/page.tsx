import { listEnquiries } from "@/lib/services/appointment-service";
import { AdminPageHeader, Table, Th, Td } from "@/components/admin/admin-ui";

export default async function AdminEnquiriesPage() {
  const enquiries = await listEnquiries();

  return (
    <>
      <AdminPageHeader title="Enquiries" description="Product and general enquiries from the site and WhatsApp." />
      <Table>
        <thead>
          <tr>
            <Th>Client</Th>
            <Th>Message</Th>
            <Th>Product</Th>
            <Th>Channel</Th>
            <Th>Received</Th>
          </tr>
        </thead>
        <tbody>
          {enquiries.map((e) => (
            <tr key={e.id} className="hover:bg-blush/20">
              <Td>
                <div className="flex flex-col">
                  <span>{e.fullName}</span>
                  <span className="text-ink-soft">{e.phone}</span>
                </div>
              </Td>
              <Td className="max-w-xs">{e.message}</Td>
              <Td className="capitalize">{e.productSlug?.replace(/-/g, " ") ?? "—"}</Td>
              <Td className="capitalize">{e.channel}</Td>
              <Td>{new Date(e.createdAt).toLocaleDateString()}</Td>
            </tr>
          ))}
          {enquiries.length === 0 && (
            <tr>
              <Td className="text-ink-soft" colSpan={5}>No enquiries yet.</Td>
            </tr>
          )}
        </tbody>
      </Table>
    </>
  );
}
