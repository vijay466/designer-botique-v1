"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Images,
  CalendarCheck,
  MessageSquare,
  Home,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: ShoppingBag },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarCheck },
  { href: "/admin/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/admin/homepage", label: "Homepage Content", icon: Home },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[240px] flex-col border-r border-ink/10 bg-ivory px-6 py-8 md:flex">
      <Link href="/" className="font-display text-2xl tracking-[0.3em]">ZARI</Link>
      <div className="mt-1 font-eyebrow text-[10px] tracking-[0.15em] text-ink-soft">ADMIN</div>

      <nav className="mt-10 flex flex-col gap-1">
        {items.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-[2px] px-3.5 py-3 text-[13px] transition-colors",
                active ? "bg-blush text-ink" : "text-ink-soft hover:bg-blush/50 hover:text-ink"
              )}
            >
              <Icon className="h-4 w-4" strokeWidth={1.6} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/"
        target="_blank"
        className="mt-auto flex items-center gap-2 text-[12px] text-ink-soft transition-colors hover:text-rose"
      >
        <ExternalLink className="h-3.5 w-3.5" /> View live site
      </Link>
    </aside>
  );
}
