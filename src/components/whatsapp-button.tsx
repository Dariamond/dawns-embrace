import { WhatsAppIcon } from "@/components/social-icons";
import { SITE } from "@/lib/site-config";

/** Floating "chat with us" button, always visible in the bottom-right corner. */
export function WhatsAppButton() {
  if (!SITE.social.whatsapp) {
    return null;
  }

  return (
    <a
      href={SITE.social.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp for support"
      className="fixed bottom-5 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3 text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5b] sm:bottom-6 sm:right-6 sm:px-4"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-medium sm:inline">Chat with us</span>
    </a>
  );
}
