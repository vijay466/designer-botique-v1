import type { Metadata } from "next";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export const metadata: Metadata = {
  title: "Admin — ZARI",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory">
      <AdminSidebar />
      <div className="md:pl-[240px]">
        <div className="mx-auto max-w-[1200px] px-6 py-10 md:px-10">{children}</div>
      </div>
    </div>
  );
}
