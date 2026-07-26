import { z } from "zod";

export const measurementSchema = z.object({
  heightCm: z.string().optional(),
  bustChestCm: z.string().optional(),
  waistCm: z.string().optional(),
  hipCm: z.string().optional(),
  shoulderCm: z.string().optional(),
  notes: z.string().max(500).optional(),
  inspirationImageName: z.string().optional(),
});

export const appointmentSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  occasion: z.enum(["Bridal", "Reception", "Festive", "Party", "Casual"]),
  preferredDate: z.string().min(1, "Please choose a preferred date"),
  preferredTime: z.string().min(1, "Please choose a preferred time"),
  budgetRange: z.string().min(1),
  notes: z.string().max(600).optional(),
  mode: z.enum(["visit", "online-measurements"]),
  measurements: measurementSchema.optional(),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  message: z.string().min(4, "Tell us a little about what you'd like to know"),
  productSlug: z.string().optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
