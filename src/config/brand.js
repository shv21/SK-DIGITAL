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
  ownerRole: 'Founder & CEO',
  businessModel: 'Founder & CEO',
  tagline: 'Build. Promote. Grow.',
  phoneDisplay: '+91 8840091758',
  phoneHref: 'tel:+918840091758',
  email: import.meta.env.VITE_CONTACT_EMAIL || 'skdigitaltechnologies@gmail.com',
  get emailHref() {
    return `mailto:${this.email}`;
  },
  whatsappNumber: '918840091758',
  whatsappPrefill:
    'Hi Shubham, I am interested in your digital services. Please share more details.',
  getWhatsAppUrl(message) {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  },
  get whatsappHref() {
    return this.getWhatsAppUrl(this.whatsappPrefill);
  },
  location: 'Banda, Uttar Pradesh, India',
  serviceArea: 'All India',
  siteUrl: (import.meta.env.VITE_SITE_URL || 'https://skdigitaltechnologies.in').replace(/\/$/, ''),
  logoSrc: '/images/logo-mark.png',
  logoFullSrc: '/images/logo-full.png',
  founderPhotoSrc: '/images/founder-shubham-kumar.jpg',
  // Verified social profiles
  socialLinks: [
    { name: 'Instagram', href: 'https://www.instagram.com/skdigitaltechnologie/' },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61597370226622',
    },
    { name: 'YouTube', href: 'https://www.youtube.com/@SKDigitalTechnologies-u8x' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/sk-digital-technologies/' },
  ],
  liveProjectUrl: 'https://jeevanshailiayurveda.com',
  copyrightYear: 2026,
};
