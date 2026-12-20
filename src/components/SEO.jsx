import { useEffect } from 'react';
import { BRAND_CONFIG } from '../config/brand';

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let link = document.head.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export default function SEO({
  title,
  description,
  path = '/',
  type = 'website',
  schema = null,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${BRAND_CONFIG.brandName}`
      : `${BRAND_CONFIG.brandName} | ${BRAND_CONFIG.tagline}`;
    const canonicalUrl = `${BRAND_CONFIG.siteUrl}${path.startsWith('/') ? path : `/${path}`}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', BRAND_CONFIG.brandName);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertLink('canonical', canonicalUrl);

    const existingSchema = document.getElementById('ld-json-page');
    if (existingSchema) {
      existingSchema.remove();
    }

    const baseOrgSchema = {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: BRAND_CONFIG.brandName,
      legalName: BRAND_CONFIG.legalBusinessName,
      url: BRAND_CONFIG.siteUrl,
      telephone: BRAND_CONFIG.phoneDisplay,
      email: BRAND_CONFIG.email,
      areaServed: 'IN',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Banda',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
      founder: {
        '@type': 'Person',
        name: BRAND_CONFIG.ownerName,
        jobTitle: BRAND_CONFIG.ownerRole,
        ...(BRAND_CONFIG.founderPhotoSrc
          ? { image: `${BRAND_CONFIG.siteUrl}${BRAND_CONFIG.founderPhotoSrc}` }
          : {}),
      },
      sameAs: BRAND_CONFIG.socialLinks.map((social) => social.href),
    };

    const payload = schema || baseOrgSchema;
    const script = document.createElement('script');
    script.id = 'ld-json-page';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload);
    document.head.appendChild(script);
  }, [title, description, path, type, schema]);

  return null;
}
