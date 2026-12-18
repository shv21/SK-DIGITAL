import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import FaqAccordion from '../components/FaqAccordion';
import ServiceHeroBackdrop from '../components/ServiceHeroBackdrop';
import { FAQS } from '../data/faqs';
import { BRAND_CONFIG } from '../config/brand';

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <SEO
        title="Frequently Asked Questions"
        description="Answers to common questions about website development, app development, digital marketing, pricing, and working process."
        path="/faq"
        schema={faqSchema}
      />

      <section className="page-hero bg-[#0B1730] py-16 text-white sm:py-20">
        <ServiceHeroBackdrop slug="page:faq" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
            Clarity &amp; Transparency
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Everything you need to know before starting your website, application, or marketing
            project.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={FAQS} headingId="faq-page-list" />

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-white p-6 border border-slate-200 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="text-lg font-bold text-[#0B1730]">Still have a specific question?</h2>
              <p className="mt-1 text-sm text-slate-600">
                Reach out directly and we will be happy to clarify.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Contact Us
              </Link>
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0B1730] hover:bg-slate-50"
              >
                <MessageCircle className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
