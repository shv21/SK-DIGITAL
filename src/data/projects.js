/**
 * Portfolio & Case Study Showcase
 *
 * IMPORTANT: Only genuine projects or clearly labeled demonstration concepts are listed.
 * No invented client names, fake revenue numbers, or fabricated campaign metrics.
 */
export const PROJECT_CATEGORIES = [
  'All',
  'Websites',
  'Applications',
  'Digital Marketing',
  'Creative Projects',
];

export const PROJECTS = [
  {
    slug: 'local-healthcare-clinic-website-concept',
    title: 'Arogya Care Clinic — Appointment & Service Portal',
    category: 'Websites',
    isDemo: true,
    badge: 'Demonstration Concept',
    shortDescription:
      'A mobile-first clinic website concept designed to help patients browse departments, check consultation hours, and book appointments via WhatsApp.',
    technologies: ['React', 'Tailwind CSS', 'Vite', 'Responsive UI'],
    keyFeatures: [
      'Department directory with doctor availability',
      'One-tap WhatsApp appointment prefill',
      'Accessible typography & fast mobile loading',
    ],
    background:
      'Many regional clinics and healthcare practices rely solely on phone calls or word of mouth, leaving patients without clear information on consultation timings or available specialties.',
    objectives: [
      'Present medical departments and timings in a calm, trustworthy layout',
      'Make appointment enquiries effortless on mobile phones',
      'Ensure high readability and clear contrast for all age groups',
    ],
    challenges:
      'Balancing clinical credibility with warmth while keeping navigation simple enough for first-time mobile visitors.',
    solution:
      'Designed a clean two-tone navy and white interface with structured department cards, clear clinic hours, and a direct WhatsApp booking action.',
    designApproach:
      'High-contrast typography, generous whitespace, and clear visual hierarchy prioritizing location, timings, and booking CTAs.',
    deliverables: [
      'Responsive multi-section clinic web interface',
      'Department & FAQ modules',
      'WhatsApp appointment deep-link integration',
    ],
    liveUrl: null,
    theme: {
      accent: '#2563EB',
      bg: '#EEF4FF',
      mockupType: 'clinic',
    },
  },
  {
    slug: 'retail-inventory-order-tracker-app',
    title: 'VyaparFlow — Order & Enquiry Management Dashboard',
    category: 'Applications',
    isDemo: true,
    badge: 'Demonstration Concept',
    shortDescription:
      'A clean web application concept for small businesses to track customer enquiries, order statuses, and follow-up reminders in one place.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    keyFeatures: [
      'Filterable enquiry & order pipeline',
      'Status tags and follow-up notes',
      'Clean responsive table & card views',
    ],
    background:
      'Growing local businesses often lose track of WhatsApp and phone enquiries when managing everything in scattered notebooks or chat threads.',
    objectives: [
      'Centralize incoming leads and order stages in a simple interface',
      'Provide fast search and status filtering on desktop and mobile',
      'Keep data entry minimal for busy business owners',
    ],
    challenges:
      'Making a data-rich dashboard feel approachable and uncluttered on smaller laptop and tablet screens.',
    solution:
      'Built a modular dashboard layout with clear status badges, quick-filter pills, and a streamlined detail drawer.',
    designApproach:
      'SaaS-inspired card grid with restrained color coding for status clarity and zero unnecessary visual noise.',
    deliverables: [
      'Frontend dashboard application',
      'REST API schema & CRUD endpoints',
      'Validation & status workflow logic',
    ],
    liveUrl: null,
    theme: {
      accent: '#0B1730',
      bg: '#F1F5F9',
      mockupType: 'dashboard',
    },
  },
  {
    slug: 'regional-education-institute-seo-structure',
    title: 'VidyaSetu Academy — Technical SEO & GEO Architecture',
    category: 'Creative Projects',
    isDemo: true,
    badge: 'Demonstration Concept',
    shortDescription:
      'Search-first website architecture and structured FAQ system designed to improve course discoverability across regional search queries.',
    technologies: ['HTML5', 'Schema.org JSON-LD', 'Technical SEO', 'GEO'],
    keyFeatures: [
      'Course-specific semantic landing pages',
      'FAQPage & EducationalOrganization schema',
      'Clean URL hierarchy & XML sitemap',
    ],
    background:
      'Educational institutes frequently publish course details inside unindexed PDFs or image flyers, making it difficult for students and parents to find accurate details on Google.',
    objectives: [
      'Convert static brochure info into crawlable, structured web pages',
      'Implement clear metadata and schema for search engines and AI answers',
      'Improve mobile page speed on 4G connections',
    ],
    challenges:
      'Organizing multiple course streams and admission FAQs without overwhelming visitors.',
    solution:
      'Created dedicated course templates with clear headings, scannable syllabus summaries, and structured Q&A blocks.',
    designApproach:
      'Content-first hierarchy with clear section anchors, readable tables, and sticky enquiry triggers.',
    deliverables: [
      'Technical SEO & URL architecture blueprint',
      'JSON-LD structured data templates',
      'On-page metadata & sitemap setup',
    ],
    liveUrl: null,
    theme: {
      accent: '#F59E0B',
      bg: '#FFFBEB',
      mockupType: 'seo',
    },
  },
  {
    slug: 'pan-india-d2c-campaign-landing-system',
    title: 'KalaCraft Home — Campaign Landing & Meta Ads Funnel',
    category: 'Digital Marketing',
    isDemo: true,
    badge: 'Demonstration Concept',
    shortDescription:
      'A conversion-focused campaign landing page and ad creative framework built to turn social ad clicks into WhatsApp catalog enquiries.',
    technologies: ['React', 'Meta Pixel Architecture', 'Conversion UI', 'WhatsApp API'],
    keyFeatures: [
      'Dedicated product-storytelling landing page',
      'Direct WhatsApp catalog enquiry CTA',
      'Clear trust & delivery policy sections',
    ],
    background:
      'Sending paid social traffic to a generic homepage often leads to high bounce rates because visitors do not immediately see the offer they clicked on.',
    objectives: [
      'Match ad messaging directly to the landing page headline and visuals',
      'Reduce friction between product discovery and WhatsApp enquiry',
      'Track key engagement events cleanly',
    ],
    challenges:
      'Presenting craftsmanship and product details convincingly on mobile screens without heavy, slow-loading scripts.',
    solution:
      'Structured a focused single-flow landing experience with fast-loading visual cards, clear pricing/enquiry cues, and persistent mobile CTA.',
    designApproach:
      'Editorial spacing paired with high-contrast action buttons and transparent shipping/policy disclosures.',
    deliverables: [
      'Campaign landing page template',
      'Ad-to-page messaging alignment guide',
      'Event tracking & WhatsApp UTM structure',
    ],
    liveUrl: null,
    theme: {
      accent: '#2563EB',
      bg: '#EFF6FF',
      mockupType: 'marketing',
    },
  },
  {
    slug: 'service-brand-social-content-system',
    title: 'Nirman Associates — Social Media Brand Kit & Calendar',
    category: 'Digital Marketing',
    isDemo: true,
    badge: 'Demonstration Concept',
    shortDescription:
      'A cohesive social media visual system and monthly content framework tailored for a B2B service business.',
    technologies: ['Content Strategy', 'Carousel Templates', 'Brand Guidelines'],
    keyFeatures: [
      '4-pillar weekly content cadence',
      'Consistent navy & amber visual grid',
      'Educational & service-highlight formats',
    ],
    background:
      'Service businesses often struggle to maintain visual consistency on Instagram and LinkedIn, leading to fragmented brand perception.',
    objectives: [
      'Establish a recognizable visual template system',
      'Balance educational posts with clear service reminders',
      'Simplify monthly content approvals',
    ],
    challenges:
      'Turning technical service topics into concise, scannable carousel slides.',
    solution:
      'Developed reusable post archetypes covering process explainers, FAQs, project spotlights, and direct contact prompts.',
    designApproach:
      'Clean typographic layouts with strong grid alignment and restrained brand accents.',
    deliverables: [
      '30-day structured content calendar',
      'Reusable social post & carousel layouts',
      'Caption & hashtag framework',
    ],
    liveUrl: null,
    theme: {
      accent: '#142B52',
      bg: '#F5F7FB',
      mockupType: 'social',
    },
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug);
}
