import { listAppointments } from "@/lib/services/appointment-service";
import { AdminPageHeader, Table, Th, Td } from "@/components/admin/admin-ui";

export default async function AdminAppointmentsPage() {
  const appointments = await listAppointments();

  return (
    <>
      <AdminPageHeader title="Appointments" description="Consultation requests submitted through the site." />
      <Table>
        <thead>
          <tr>
            <Th>Client</Th>
            <Th>Occasion</Th>
            <Th>Preferred Slot</Th>
            <Th>Mode</Th>
            <Th>Budget</Th>
            <Th>Contact</Th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a) => (
            <tr key={a.id} className="hover:bg-blush/20">
              <Td>{a.fullName}</Td>
              <Td>{a.occasion}</Td>
              <Td>{a.preferredDate} · {a.preferredTime}</Td>
              <Td className="capitalize">{a.mode.replace("-", " ")}</Td>
              <Td>{a.budgetRange}</Td>
              <Td>
                <div className="flex flex-col">
                  <span>{a.phone}</span>
                  {a.email && <span className="text-ink-soft">{a.email}</span>}
                </div>
              </Td>
            </tr>
          ))}
          {appointments.length === 0 && (
            <tr>
              <Td className="text-ink-soft" colSpan={6}>No appointments yet.</Td>
            </tr>
          )}
        </tbody>
      </Table>
    </>
  );
}
