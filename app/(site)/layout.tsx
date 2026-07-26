import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { primaryNav, footerNav } from "@/data/content";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScrollProvider>
      <Navbar links={primaryNav} />
      <main>{children}</main>
      <Footer explore={footerNav.explore} visit={footerNav.visit} follow={footerNav.follow} />
      <WhatsAppFloat />
    </SmoothScrollProvider>
  );
}
