export const INSIGHT_CATEGORIES = [
  'All',
  'Website Development',
  'SEO & GEO',
  'Digital Marketing',
  'Business Growth',
];

export const INSIGHTS = [
  {
    slug: 'why-modern-business-websites-need-clarity-first',
    title: 'Why Modern Business Websites Need Clarity Before Complexity',
    category: 'Website Development',
    readTime: '4 min read',
    publishedLabel: 'Editorial Guide',
    excerpt:
      'Visitors decide within seconds whether your business feels trustworthy. Here is how clear hierarchy, fast mobile layouts, and direct enquiry paths outperform cluttered templates.',
    sections: [
      {
        heading: 'First Impressions Happen on Mobile',
        body: 'Most local and pan-India customers open a business website on a smartphone first. If the page takes too long to load or buries the core offering under generic stock banners, visitors leave before reading a single paragraph.',
      },
      {
        heading: 'Structure Around Customer Questions',
        body: 'A strong business website answers three questions immediately: what you do, who you help, and how someone can start a conversation. Clear headlines, scannable service blocks, and an obvious WhatsApp or enquiry action remove friction.',
      },
      {
        heading: 'Maintainable Foundations Matter',
        body: 'Clean semantic HTML, accessible contrast, and modular components mean your website can grow into new services, case studies, or landing pages without starting over every year.',
      },
    ],
  },
  {
    slug: 'preparing-your-business-for-seo-and-geo-search',
    title: 'Preparing Your Business Website for Both Search Engines and AI Answers',
    category: 'SEO & GEO',
    readTime: '5 min read',
    publishedLabel: 'Search Strategy',
    excerpt:
      'Traditional SEO gets your pages crawled and ranked; Generative Engine Optimization (GEO) ensures AI search summaries understand your services accurately.',
    sections: [
      {
        heading: 'Why Structure Beats Keyword Stuffing',
        body: 'Search engines and AI assistants both rely on clear headings, factual service descriptions, and consistent business details. Writing directly for human buyers while using semantic tags works for both.',
      },
      {
        heading: 'The Role of JSON-LD Structured Data',
        body: 'Adding Organization, Service, and FAQPage schema gives machines explicit context about your business location, contact channels, and offerings without changing what visitors see on screen.',
      },
      {
        heading: 'Local and Pan-India Discoverability',
        body: 'Keeping your service area, location, and contact details consistent across every page helps regional customers find you with confidence.',
      },
    ],
  },
  {
    slug: 'connecting-meta-and-google-ads-to-whatsapp-enquiries',
    title: 'Connecting Paid Campaigns Directly to Meaningful Conversations',
    category: 'Digital Marketing',
    readTime: '4 min read',
    publishedLabel: 'Performance Guide',
    excerpt:
      'Running ads without a focused landing experience wastes budget. Learn how aligning ad copy, landing pages, and WhatsApp prefill links improves enquiry quality.',
    sections: [
      {
        heading: 'Match the Promise of the Ad',
        body: 'When someone clicks a Meta or Google ad for a specific service, sending them to a generic homepage forces them to hunt for information. A dedicated service page or focused landing section keeps momentum intact.',
      },
      {
        heading: 'Reduce Friction With Pre-Filled WhatsApp Flows',
        body: 'For many Indian service businesses, a direct WhatsApp conversation is more natural than a 10-field form. Combining a clean enquiry form with a one-tap WhatsApp option lets prospects choose how they prefer to connect.',
      },
    ],
  },
  {
    slug: 'digital-transformation-for-growing-indian-businesses',
    title: 'Practical Digital Steps for Growing Businesses Across India',
    category: 'Business Growth',
    readTime: '5 min read',
    publishedLabel: 'Strategy',
    excerpt:
      'You do not need an enterprise budget to build a credible digital presence. Start with the right sequence: foundation, visibility, and consistent follow-up.',
    sections: [
      {
        heading: 'Stage 1: Establish a Credible Home Base',
        body: 'Social media profiles are rented space. A fast, owned website gives your business permanence, search visibility, and a place to present your work professionally.',
      },
      {
        heading: 'Stage 2: Make Enquiry Tracking Simple',
        body: 'Whether through structured email notifications, stored enquiry logs, or organized WhatsApp follow-ups, every lead deserves a timely, clear response.',
      },
      {
        heading: 'Stage 3: Iterate Based on Real Feedback',
        body: 'Once your core website and search foundation are live, expand deliberately into targeted campaigns, custom web tools, or deeper content.',
      },
    ],
  },
];

export function getInsightBySlug(slug) {
  return INSIGHTS.find((article) => article.slug === slug);
}
