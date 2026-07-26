import Link from "next/link";
import { catalogService, contentService } from "@/lib/services/catalog-service";
import { listAppointments, listEnquiries } from "@/lib/services/appointment-service";
import { AdminPageHeader, StatCard } from "@/components/admin/admin-ui";

export default async function AdminDashboardPage() {
  const [products, collections, gallery, appointments, enquiries] = await Promise.all([
    catalogService.getAllProducts(),
    catalogService.getAllCollections(),
    contentService.getGallery(),
    listAppointments(),
    listEnquiries(),
  ]);

  return (
    <>
      <AdminPageHeader title="Dashboard" description="A quick snapshot of the storefront." />

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Products" value={products.length} hint={`${collections.length} collections`} />
        <StatCard label="Gallery Items" value={gallery.length} />
        <StatCard label="Appointments" value={appointments.length} hint="all time" />
        <StatCard label="Enquiries" value={enquiries.length} hint="all time" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="border border-ink/10 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-xl">Recent Appointments</h3>
            <Link href="/admin/appointments" className="text-[12px] uppercase tracking-[0.08em] text-rose">View all</Link>
          </div>
          <ul className="flex flex-col divide-y divide-ink/10">
            {appointments.slice(0, 4).map((a) => (
              <li key={a.id} className="flex items-center justify-between py-3 text-[13.5px]">
                <span>{a.fullName}</span>
                <span className="text-ink-soft">{a.occasion} · {a.preferredDate}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-ink/10 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-xl">Recent Enquiries</h3>
            <Link href="/admin/enquiries" className="text-[12px] uppercase tracking-[0.08em] text-rose">View all</Link>
          </div>
          <ul className="flex flex-col divide-y divide-ink/10">
            {enquiries.slice(0, 4).map((e) => (
              <li key={e.id} className="flex items-center justify-between py-3 text-[13.5px]">
                <span>{e.fullName}</span>
                <span className="max-w-[55%] truncate text-ink-soft">{e.message}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
