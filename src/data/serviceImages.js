/**
 * Hero background images for each service detail page.
 * Files live in /public/images/services and are referenced by service slug.
 */
export const SERVICE_HERO_IMAGES = {
  'website-development': '/images/services/website-development.jpg',
  'app-development': '/images/services/app-development.jpg',
  'digital-marketing': '/images/services/digital-marketing.jpg',
  'performance-marketing': '/images/services/performance-marketing.jpg',
  'seo-services': '/images/services/seo-services.jpg',
  'geo-optimization': '/images/services/geo-optimization.jpg',
  'meta-ads': '/images/services/meta-ads.jpg',
  'google-ads': '/images/services/google-ads.jpg',
  'social-media-management': '/images/services/social-media-management.jpg',
  'email-marketing': '/images/services/email-marketing.jpg',
  'content-marketing': '/images/services/content-marketing.jpg',
  'analytics-and-reporting': '/images/services/analytics-and-reporting.jpg',
};

export function getServiceHeroImage(slug) {
  return SERVICE_HERO_IMAGES[slug] || null;
}
