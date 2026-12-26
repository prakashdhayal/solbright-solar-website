/**
 * Everything the site says about the company. Only what Solbright has given us is filled in; `TBD` shows a visible
 * "[... - to be provided]" marker on the page and is listed before every build.
 */
import type { ImageMetadata } from 'astro';

export const TBD = null;

/** GitHub's address (a sub-folder) until the client's domain is bought: a preview, kept out of search results. */
export const SITE_URL = 'https://prakashdhayal.github.io/solbright-solar-website';
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/$/, '');
export const PREVIEW = new URL(SITE_URL).hostname.endsWith('.github.io');

/** A page or file of this site by its path from the site's root. Anchors (#enquiry) pass through. */
export const link = (path: string) => (path.startsWith('/') ? BASE_PATH + path : path);

export const COMPANY = {
  name: 'Solbright Solar Solution',
  /** To be checked against the GST / incorporation certificate before going live. */
  legalName: 'Solbright Solar Solution Pvt Ltd',
} as const;

export const CONTACT: Record<'phone' | 'phoneHref' | 'whatsappDigits' | 'email' | 'hours', string | null> = {
  phone: TBD, // '+91 98765 43210'
  phoneHref: TBD, // 'tel:+919876543210'
  whatsappDigits: TBD, // '919876543210'
  email: TBD,
  hours: TBD,
};

/** About: a few lines on who they are, in facts they gave us. */
export const ABOUT: Record<'story', string | null> = {
  story: TBD,
};

/** Finished installations. A customer's name and photo only with their consent; no address or GPS stamp in a photo. */
export const PROJECTS: { place: string; kw: number; system: string; year: number; photo?: ImageMetadata }[] = [];

/** Each branch: its town, address and phone. */
export const BRANCHES: { town: string; address: string; phone: string }[] = [];

/** Brands in stock, as names. "Authorised dealer" only with the client's proof. */
export const PANEL_BRANDS: string[] = [];

/** Without the company's number (preview) WhatsApp opens and asks whom to send to. */
export const WHATSAPP = `https://wa.me/${CONTACT.whatsappDigits ?? ''}`;

export const NAV = [
  { href: '/materials/', label: 'Materials' },
  { href: '/dealers/', label: 'For dealers' },
  { href: '/installation/', label: 'Installation' },
  { href: '/projects/', label: 'Projects' },
  { href: '/branches/', label: 'Branches' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
] as const;
