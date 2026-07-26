"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquirySchema, EnquiryFormValues } from "@/lib/validations/appointment-schema";
import { submitEnquiry } from "@/lib/services/appointment-service";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({ resolver: zodResolver(enquirySchema) });

  const onSubmit = async (values: EnquiryFormValues) => {
    await submitEnquiry({ ...values, channel: "form" });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-hairline p-10 text-center">
        <div className="font-display text-[44px] leading-none text-gold">✓</div>
        <h4 className="mt-3 font-display text-2xl">Message sent</h4>
        <p className="mt-2 text-[13.5px] text-ink-soft">We&apos;ll get back to you within one business day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label>Full Name</Label>
          <Input placeholder="Your name" {...register("fullName")} />
          {errors.fullName && <span className="text-[11px] text-red-500">{errors.fullName.message}</span>}
        </div>
        <div className="flex flex-col gap-2">
          <Label>Phone</Label>
          <Input placeholder="+91 00000 00000" {...register("phone")} />
          {errors.phone && <span className="text-[11px] text-red-500">{errors.phone.message}</span>}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label>Message</Label>
        <Textarea rows={4} placeholder="How can we help?" {...register("message")} />
        {errors.message && <span className="text-[11px] text-red-500">{errors.message.message}</span>}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-2 bg-gold px-7 py-4 font-eyebrow text-[12px] uppercase tracking-[0.1em] text-ink transition-colors hover:bg-gold-soft disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
