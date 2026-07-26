import { AppointmentRequest, EnquiryRequest } from "@/types";
import { AppointmentRepository, EnquiryRepository } from "../types";

// In-memory store for the prototype. Resets on server restart.
// A real implementation would write to Postgres/Supabase via Prisma here,
// behind the exact same interface.
const appointmentStore: (AppointmentRequest & { id: string; createdAt: string })[] = [
  {
    id: "apt-seed-1",
    fullName: "Ishita Sharma",
    phone: "+91 98765 43210",
    email: "ishita@example.com",
    occasion: "Bridal",
    preferredDate: "2026-08-14",
    preferredTime: "11:00",
    budgetRange: "₹1,50,000 – ₹5,00,000",
    notes: "Looking for a red and gold lehenga, wedding in December.",
    mode: "visit",
    createdAt: "2026-07-20T10:00:00.000Z",
  },
  {
    id: "apt-seed-2",
    fullName: "Rhea Kapoor",
    phone: "+91 91234 56789",
    occasion: "Reception",
    preferredDate: "2026-08-02",
    preferredTime: "15:30",
    budgetRange: "₹50,000 – ₹1,50,000",
    mode: "online-measurements",
    measurements: { heightCm: "165", bustChestCm: "86", waistCm: "70", hipCm: "94", shoulderCm: "38" },
    createdAt: "2026-07-22T09:30:00.000Z",
  },
];

const enquiryStore: EnquiryRequest[] = [
  {
    id: "enq-seed-1",
    productSlug: "meherzi-lehenga",
    fullName: "Divya Nair",
    phone: "+91 99887 66554",
    message: "Is this lehenga available in emerald green?",
    createdAt: "2026-07-23T12:00:00.000Z",
    channel: "form",
  },
];

let apptCounter = appointmentStore.length;
let enquiryCounter = enquiryStore.length;

export class LocalAppointmentRepository implements AppointmentRepository {
  async submit(request: AppointmentRequest) {
    apptCounter += 1;
    const id = `apt-${apptCounter}`;
    appointmentStore.unshift({ ...request, id, createdAt: new Date().toISOString() });
    return { id, status: "received" as const };
  }

  async listAll() {
    return appointmentStore;
  }
}

export class LocalEnquiryRepository implements EnquiryRepository {
  async submit(enquiry: Omit<EnquiryRequest, "id" | "createdAt">) {
    enquiryCounter += 1;
    const record: EnquiryRequest = {
      ...enquiry,
      id: `enq-${enquiryCounter}`,
      createdAt: new Date().toISOString(),
    };
    enquiryStore.unshift(record);
    return record;
  }

  async listAll() {
    return enquiryStore;
  }
}
