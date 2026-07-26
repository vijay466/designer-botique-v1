"use server";

import { repositories } from "@/lib/repositories";
import { appointmentSchema, enquirySchema } from "@/lib/validations/appointment-schema";
import { AppointmentRequest, EnquiryRequest } from "@/types";

export type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

/**
 * Service layer: validates input, talks to the repository layer, and
 * shapes the response for the UI. This is the seam where you'd later add
 * things like email notifications, CRM sync, or rate limiting without
 * touching components or repositories.
 */
export async function submitAppointment(
  input: AppointmentRequest
): Promise<ActionResult<{ id: string }>> {
  const parsed = appointmentSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid appointment request" };
  }
  const result = await repositories.appointments.submit(parsed.data as AppointmentRequest);
  return { success: true, data: { id: result.id } };
}

export async function listAppointments() {
  return repositories.appointments.listAll();
}

export async function submitEnquiry(
  input: Omit<EnquiryRequest, "id" | "createdAt">
): Promise<ActionResult<EnquiryRequest>> {
  const parsed = enquirySchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid enquiry" };
  }
  const record = await repositories.enquiries.submit(input);
  return { success: true, data: record };
}

export async function listEnquiries() {
  return repositories.enquiries.listAll();
}
