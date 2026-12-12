import Image from "next/image";
import Link from "next/link";

import { SocialLinks, WhatsAppIcon } from "@/components/social-icons";
import { SITE } from "@/lib/site-config";

/** Storefront footer: brand, quick links, social + WhatsApp, optional contact details. */
export function SiteFooter() {
  const { email, phone, address, hours } = SITE.contact;
  const hasContact = Boolean(email || phone || address || hours);

  return (
    <footer className="bg-gulf-blue text-brand-white">
      <div
        className={`mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 ${
          hasContact ? "lg:grid-cols-4" : "lg:grid-cols-3"
        }`}
      >
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/brand/brand-logo.png"
              alt=""
              width={78}
              height={92}
              className="h-10 w-auto object-contain"
            />
            <span className="text-lg font-semibold tracking-tight">
              {SITE.name}
            </span>
          </div>
          <p className="mt-3 text-sm text-brand-white/70">{SITE.tagline}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-white/60">
            Quick links
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/shop" className="hover:underline">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:underline">
                Cart
              </Link>
            </li>
            <li>
              <Link href="/orders" className="hover:underline">
                My orders
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-white/60">
            Connect with us
          </h2>
          <SocialLinks className="mt-3" />
          {SITE.social.whatsapp && (
            <a
              href={SITE.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm hover:underline"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat with us on WhatsApp
            </a>
          )}
        </div>

        {hasContact && (
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-white/60">
              Contact
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="hover:underline">
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:${phone}`} className="hover:underline">
                    {phone}
                  </a>
                </li>
              )}
              {address && <li>{address}</li>}
              {hours && <li className="text-brand-white/70">{hours}</li>}
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-brand-white/15">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-brand-white/60">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
