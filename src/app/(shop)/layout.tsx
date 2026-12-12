import type { ReactNode } from "react";

import { ShopNav } from "@/components/shop-nav";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    // Column layout so the footer sits at the bottom of the screen on short pages.
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <ShopNav />
      <div className="flex-1">{children}</div>
      <SiteFooter />
      <WhatsAppButton />
    </div>
  );
}
