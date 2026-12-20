import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, User } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import ServiceHeroBackdrop from '../components/ServiceHeroBackdrop';
import OurStorySection from '../components/OurStorySection';
import { BRAND_CONFIG } from '../config/brand';

const VALUES = [
  {
    title: 'Understanding Requirements First',
    description:
      'Before recommending any design or marketing channel, we take time to understand your business model, customers, and practical goals.',
  },
  {
    title: 'Plain-Language Communication',
    description:
      'No confusing technical jargon. You receive clear updates, honest timelines, and straightforward explanations at every stage.',
  },
  {
    title: 'Quality & Maintainability',
    description:
      'Every website and application is built with clean structure, mobile responsiveness, and attention to usability.',
  },
  {
    title: 'Founder-Led Accountability',
    description:
      'You work directly with Shubham Kumar, Founder & CEO, from the initial consultation through final delivery and ongoing support.',
  },
];

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description={`Learn about ${BRAND_CONFIG.brandName} (${BRAND_CONFIG.legalBusinessName}), founded by ${BRAND_CONFIG.ownerName}, ${BRAND_CONFIG.ownerRole}, in Banda, Uttar Pradesh, serving clients across India.`}
        path="/about"
      />

      <section className="page-hero bg-[#0B1730] py-16 text-white sm:py-20">
        <ServiceHeroBackdrop slug="page:about" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
              About {BRAND_CONFIG.brandName}
            </span>
            <h1 className="text-3xl font-extrabold sm:text-5xl">
              Technology That Helps Businesses Move Forward.
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              An independent digital development and marketing practice dedicated to building
              practical, trustworthy digital solutions for businesses across India.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-[#F5F7FB] p-6">
                {BRAND_CONFIG.founderPhotoSrc ? (
                  <img
                    src={BRAND_CONFIG.founderPhotoSrc}
                    alt={`${BRAND_CONFIG.ownerName}, ${BRAND_CONFIG.ownerRole} of ${BRAND_CONFIG.brandName}`}
                    className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#0B1730] to-[#142B52] p-6 text-center text-white">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                      <User className="h-12 w-12 text-[#F59E0B]" aria-hidden="true" />
                    </div>
                    <div className="mt-4 text-xl font-bold">{BRAND_CONFIG.ownerName}</div>
                    <div className="text-xs font-medium text-blue-200">
                      {BRAND_CONFIG.ownerRole}
                    </div>
                  </div>
                )}

                <div className="mt-5 space-y-3 px-1">
                  <div>
                    <div className="text-xl font-extrabold text-[#0B1730]">
                      {BRAND_CONFIG.ownerName}
                    </div>
                    <div className="mt-0.5 inline-flex items-center rounded-full bg-[#0B1730] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F59E0B]">
                      {BRAND_CONFIG.ownerRole}
                    </div>
                  </div>
                  <div className="space-y-2 border-t border-slate-200 pt-3 text-sm text-slate-700">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      <span>{BRAND_CONFIG.location}</span>
                    </div>
                    <div className="text-xs text-slate-500">
                      Service Area: {BRAND_CONFIG.serviceArea}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl font-extrabold text-[#0B1730] sm:text-3xl">
                Direct Expertise Without Agency Overhead
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                {BRAND_CONFIG.legalBusinessName} (operating under {BRAND_CONFIG.brandName}) was
                founded and is led by {BRAND_CONFIG.ownerName}, {BRAND_CONFIG.ownerRole}, from
                Banda, Uttar Pradesh. Rather than operating as a layered agency, projects are
                handled directly with clear ownership and personal attention.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Our vision is straightforward: help businesses establish a credible digital
                foundation, communicate clearly with their customers, and adopt tools that
                genuinely support growth.
              </p>

              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                {VALUES.map((val) => (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-5"
                  >
                    <div className="flex items-center gap-2 text-sm font-bold text-[#0B1730]">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      <span>{val.title}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{val.description}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Start a Conversation
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1730] hover:bg-slate-50"
                >
                  <MessageCircle className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <OurStorySection variant="page" />
    </>
  );
}
