// Single source of truth for business facts (NAP), navigation and integrations.
// Every value here is published on the site and in structured data, so keep it verified.
// Items still awaiting confirmation from the client are listed in docs/content-inventory.md.

export const site = {
  url: 'https://ndbrestoration.com',
  locale: 'en-US',
  name: 'NDB Restoration',
  legalName: 'NDB Restoration Services LLC',
  description:
    'Water, fire, mold and storm damage restoration for homes and businesses in Atlanta, Georgia. Emergency line available 24/7.',
  phone: {
    display: '(470) 895-2938',
    href: 'tel:+14708952938',
    e164: '+1-470-895-2938',
  },
  email: 'ndbrestorationga@gmail.com',
  // ponytail: WhatsApp assumed on the main line; give it its own number here if the client uses another.
  whatsapp: `https://wa.me/14708952938?text=${encodeURIComponent('Hi NDB Restoration, I need help with property damage.')}`,
  // IICRC logo use is reserved to IICRC Certified Firms; NDB's registration was confirmed by the team (Dec 2026).
  certification: 'IICRC-certified water damage technician',
  // Service-area business: no street address is published (see inventory: the address listed
  // in some directories, 1 Philips Dr NW, is a downtown arena and has not been confirmed).
  city: 'Atlanta',
  region: 'GA',
  regionName: 'Georgia',
  country: 'US',
  areaServed: 'Atlanta, Georgia and nearby communities',
  availability: 'Emergency line available 24 hours a day, 7 days a week',
  // Linked from the original site's header. Facebook link on the original pointed to facebook.com only, so it is omitted.
  social: [{ label: 'Instagram', href: 'https://www.instagram.com/ndb.restoration.services' }],
} as const;

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' },
] as const;

export const legalNav = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Use', href: '/terms-of-use' },
] as const;

// Integrations are configured through environment variables (see .env.example). Nothing is
// loaded or sent when a value is empty, and no tracking IDs are invented here.
export const integrations = {
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
  gtmId: import.meta.env.PUBLIC_GTM_ID ?? '',
  ga4Id: import.meta.env.PUBLIC_GA4_ID ?? '',
  // NDB's own Google Ads account (435-412-3705). The tag proves to Google that this site belongs to the business in the
  // ads, whose number, (470) 308-9291, is not the site's; the label counts taps on the phone number.
  googleAdsId: 'AW-18607209887',
  googleAdsCallLabel: 'AW-18607209887/scMCCNTMmtMdEJ_7zahF',
  gscVerification: import.meta.env.PUBLIC_GSC_VERIFICATION ?? '',
};
