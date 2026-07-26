"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({
  phone = "919000000000",
  message = "Hi ZARI, I'd like to know more about your collections.",
}: {
  phone?: string;
  message?: string;
}) {
  const pathname = usePathname();
  // Product detail pages ship their own sticky WhatsApp + Book Appointment
  // bar on mobile, so the global bubble would sit on top of it.
  const isProductDetail = /^\/products\/[^/]+$/.test(pathname ?? "");

  const href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`fixed bottom-6 right-6 z-[90] flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-gold bg-ink shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-110 ${
        isProductDetail ? "hidden lg:flex" : "flex"
      }`}
    >
      <MessageCircle className="h-6 w-6 text-gold-soft" strokeWidth={1.6} />
    </a>
  );
}
