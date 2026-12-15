/**
 * Configurable Brand & Business Identity
 *
 * Notice: The supplied requirements document references "Shubham Kumar Digital Services"
 * while the logo identity uses "SK Digital Technologies". Both are centralized here so
 * they can be updated cleanly before launch without touching components.
 */
export const BRAND_CONFIG = {
  brandName: import.meta.env.VITE_BRAND_NAME || 'SK Digital Technologies',
  legalBusinessName: import.meta.env.VITE_LEGAL_NAME || 'Shubham Kumar Digital Services',
  ownerName: 'Shubham Kumar',
  businessModel: 'Independent Digital Consultant & Sole Proprietor',
  tagline: 'Build. Promote. Grow.',
  phoneDisplay: '+91 8840091758',
  phoneHref: 'tel:+918840091758',
  whatsappNumber: '918840091758',
  whatsappPrefill:
    'Hi Shubham, I am interested in your digital services. Please share more details.',
  get whatsappHref() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappPrefill)}`;
  },
  location: 'Banda, Uttar Pradesh, India',
  serviceArea: 'All India',
  siteUrl: (import.meta.env.VITE_SITE_URL || 'https://skdigitaltechnologies.in').replace(/\/$/, ''),
  logoSrc: '/logo.svg',
  // Set to a real photo path (e.g., '/founder.jpg') when supplied; null shows a clean profile frame
  founderPhotoSrc: null,
  // Add only verified, real social profile URLs when available
  socialLinks: [
    // { name: 'LinkedIn', href: 'https://linkedin.com/in/...' },
    // { name: 'Instagram', href: 'https://instagram.com/...' },
  ],
  copyrightYear: 2026,
};
