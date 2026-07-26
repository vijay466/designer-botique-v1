"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { appointmentSchema, AppointmentFormValues } from "@/lib/validations/appointment-schema";
import { submitAppointment } from "@/lib/services/appointment-service";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const occasions = ["Bridal", "Reception", "Festive", "Party", "Casual"] as const;
const budgets = [
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "₹5,00,000+",
];

export function AppointmentForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      mode: "visit",
      occasion: "Bridal",
      budgetRange: budgets[1],
    },
  });

  const mode = watch("mode");

  const onSubmit = async (values: AppointmentFormValues) => {
    setServerError(null);
    const result = await submitAppointment(values);
    if (!result.success) {
      setServerError(result.error);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-10 text-center">
        <div className="font-display text-[52px] leading-none text-gold-soft">✓</div>
        <h4 className="mt-3.5 font-display text-[26px]">Request received</h4>
        <p className="mt-2 max-w-[36ch] mx-auto text-[13.5px] text-[#cdc0ac]">
          A ZARI design consultant will reach out within 24 hours to confirm your slot.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={cn(!compact && "max-w-xl")}>
      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Full Name" error={errors.fullName?.message}>
          <Input placeholder="Your name" {...register("fullName")} className="!text-ivory !border-ivory/25 focus:!border-gold placeholder:!text-[#7d7267]" />
        </Field>
        <Field label="Phone" error={errors.phone?.message}>
          <Input placeholder="+91 00000 00000" {...register("phone")} className="!text-ivory !border-ivory/25 focus:!border-gold placeholder:!text-[#7d7267]" />
        </Field>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Email" error={errors.email?.message}>
          <Input type="email" placeholder="you@email.com" {...register("email")} className="!text-ivory !border-ivory/25 focus:!border-gold placeholder:!text-[#7d7267]" />
        </Field>
        <Field label="Occasion">
          <Controller
            control={control}
            name="occasion"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="!text-ivory !border-ivory/25">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {occasions.map((o) => (
                    <SelectItem key={o} value={o}>
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Preferred Date" error={errors.preferredDate?.message}>
          <Input type="date" {...register("preferredDate")} className="!text-ivory !border-ivory/25 focus:!border-gold" />
        </Field>
        <Field label="Preferred Time" error={errors.preferredTime?.message}>
          <Input type="time" {...register("preferredTime")} className="!text-ivory !border-ivory/25 focus:!border-gold" />
        </Field>
      </div>

      <div className="mb-4">
        <Field label="Budget Range">
          <Controller
            control={control}
            name="budgetRange"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="!text-ivory !border-ivory/25">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {budgets.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </div>

      <div className="mb-5">
        <Field label="Notes">
          <Textarea
            rows={2}
            placeholder="Tell us a little about the occasion..."
            {...register("notes")}
            className="!text-ivory !border-ivory/25 focus:!border-gold placeholder:!text-[#7d7267]"
          />
        </Field>
      </div>

      <div className="mb-6 flex gap-6">
        <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#d8cdbe]">
          <input type="radio" value="visit" {...register("mode")} className="accent-gold" />
          Visit Boutique
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#d8cdbe]">
          <input type="radio" value="online-measurements" {...register("mode")} className="accent-gold" />
          Submit Measurements Online
        </label>
      </div>

      {mode === "online-measurements" && (
        <div className="mb-6 border border-gold/20 p-4">
          <div className="eyebrow !text-gold-soft mb-3">Basic Measurements</div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Field label="Height (cm)">
              <Input type="number" {...register("measurements.heightCm")} className="!text-ivory !border-ivory/25 focus:!border-gold" />
            </Field>
            <Field label="Bust / Chest (cm)">
              <Input type="number" {...register("measurements.bustChestCm")} className="!text-ivory !border-ivory/25 focus:!border-gold" />
            </Field>
            <Field label="Waist (cm)">
              <Input type="number" {...register("measurements.waistCm")} className="!text-ivory !border-ivory/25 focus:!border-gold" />
            </Field>
            <Field label="Hip (cm)">
              <Input type="number" {...register("measurements.hipCm")} className="!text-ivory !border-ivory/25 focus:!border-gold" />
            </Field>
            <Field label="Shoulder (cm)">
              <Input type="number" {...register("measurements.shoulderCm")} className="!text-ivory !border-ivory/25 focus:!border-gold" />
            </Field>
            <Field label="Inspiration Image">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => e.target.files?.[0]}
                className="w-full text-[12px] text-[#cdc0ac] file:mr-3 file:border-0 file:bg-gold file:px-3 file:py-1.5 file:text-[11px] file:uppercase file:tracking-[0.08em] file:text-ink"
              />
            </Field>
          </div>
        </div>
      )}

      {serverError && <p className="mb-4 text-[13px] text-red-400">{serverError}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gold py-4 font-eyebrow text-[12px] uppercase tracking-[0.1em] text-ink transition-colors hover:bg-gold-soft disabled:opacity-60"
      >
        {isSubmitting ? "Submitting…" : "Request Appointment"}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label className="!text-[#b9ab94]">{label}</Label>
      {children}
      {error && <span className="text-[11px] text-red-400">{error}</span>}
    </div>
  );
}
