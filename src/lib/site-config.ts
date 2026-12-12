// Brand details shown in the footer, the mobile menu and the floating WhatsApp
// button. Edit the values here to change them everywhere.

export type SiteConfig = {
  name: string;
  tagline: string;
  social: {
    whatsapp: string;
    tiktok: string;
    instagram: string;
  };
  /** Contact details appear in the footer only when a value is filled in. */
  contact: {
    email: string;
    phone: string;
    address: string;
    hours: string;
  };
};

export const SITE: SiteConfig = {
  name: "Dawn's Embrace",
  tagline: "A new day, a new you",
  social: {
    whatsapp: "https://wa.me/message/VGDPRG3C2KBUJ1",
    tiktok: "https://www.tiktok.com/@dawns.embrace",
    instagram: "https://www.instagram.com/officialdawnsembrace",
  },
  contact: {
    email: "",
    phone: "",
    address: "",
    hours: "",
  },
};
