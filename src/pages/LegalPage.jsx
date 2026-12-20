import SEO from '../components/SEO';
import ServiceHeroBackdrop from '../components/ServiceHeroBackdrop';
import { BRAND_CONFIG } from '../config/brand';

const POLICIES = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    description: `Privacy Policy for ${BRAND_CONFIG.brandName} (${BRAND_CONFIG.legalBusinessName}).`,
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you submit a project enquiry through our contact form or communicate with us via phone or WhatsApp, we collect only the details you voluntarily provide—such as your name, business name, phone number, email address, and project requirements.',
      },
      {
        heading: '2. How We Use Your Information',
        body: 'Your information is used strictly to respond to your enquiry, prepare project proposals, communicate about ongoing work, and provide requested support. We do not sell, rent, or trade your personal contact details to third parties.',
      },
      {
        heading: '3. Data Protection & Retention',
        body: 'Enquiry records are stored with restricted access and retained only as long as necessary to manage client communication or meet applicable legal obligations.',
      },
      {
        heading: '4. Contact for Privacy Requests',
        body: `If you would like to update or request deletion of your enquiry details, please contact ${BRAND_CONFIG.ownerName} at ${BRAND_CONFIG.phoneDisplay} or ${BRAND_CONFIG.email}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    path: '/terms-and-conditions',
    description: `Terms and Conditions governing digital services provided by ${BRAND_CONFIG.legalBusinessName}.`,
    sections: [
      {
        heading: '1. Scope of Services',
        body: `All website development, application development, SEO, and digital marketing services provided by ${BRAND_CONFIG.legalBusinessName} (${BRAND_CONFIG.brandName}) are governed by the written scope, milestones, and deliverables agreed with the client before project commencement.`,
      },
      {
        heading: '2. Client Responsibilities',
        body: 'Clients are responsible for providing accurate business information, branding assets, content, and timely feedback required to keep the project on schedule. Ad platform budgets (such as Google Ads or Meta Ads) are paid directly by the client to the respective platform.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'Upon full and final payment of the agreed project fee, custom project deliverables created specifically for the client are handed over to the client, excluding third-party open-source libraries or licensed tools governed by their respective licenses.',
      },
      {
        heading: '4. No Unverified Guarantees',
        body: 'While we apply industry best practices for design, technical SEO, and campaign setup, specific search rankings, traffic volumes, or sales outcomes depend on market factors outside any single provider’s control.',
      },
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    path: '/refund-and-cancellation-policy',
    description: `Refund and Cancellation Policy for ${BRAND_CONFIG.legalBusinessName}.`,
    sections: [
      {
        heading: '1. Project Cancellation',
        body: 'Either party may request cancellation of an ongoing project in writing. Work completed and milestones delivered up to the date of cancellation remain billable according to the agreed project schedule.',
      },
      {
        heading: '2. Advance & Milestone Payments',
        body: 'Initial advance payments cover discovery, planning, and reserved development time. If a project is cancelled before design or development work begins, a partial refund may be considered after deducting consultation and setup effort.',
      },
      {
        heading: '3. Completed Deliverables & Third-Party Costs',
        body: 'Once a milestone has been approved or delivered, fees associated with that milestone are non-refundable. Third-party expenses (domain registrations, hosting, paid plugins, or ad spend) are non-refundable.',
      },
      {
        heading: '4. Resolution',
        body: `For any billing or cancellation questions, please reach out directly to ${BRAND_CONFIG.ownerName} at ${BRAND_CONFIG.phoneDisplay} or ${BRAND_CONFIG.email} so concerns can be addressed fairly and transparently.`,
      },
    ],
  },
};

export default function LegalPage({ type }) {
  const policy = POLICIES[type] || POLICIES.privacy;

  return (
    <>
      <SEO title={policy.title} description={policy.description} path={policy.path} />

      <section className="page-hero bg-[#0B1730] py-14 text-white sm:py-16">
        <ServiceHeroBackdrop slug="page:legal" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold sm:text-4xl">{policy.title}</h1>
          <p className="mt-2 text-sm text-slate-300">
            {BRAND_CONFIG.legalBusinessName} ({BRAND_CONFIG.brandName}) • {BRAND_CONFIG.location}
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-8 sm:p-10">
            {policy.sections.map((section) => (
              <div key={section.heading} className="space-y-2">
                <h2 className="text-lg font-bold text-[#0B1730]">{section.heading}</h2>
                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
