import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { BRAND_CONFIG } from '../config/brand';

const CHAPTERS = [
  {
    step: '01',
    title: 'A Simple Beginning',
    text: 'SK Digital Technologies started with a simple belief: every business, no matter its size, deserves a digital presence that looks credible and works hard.',
  },
  {
    step: '02',
    title: 'Building the Craft',
    text: 'What began with websites grew into a complete digital practice — web and app development, SEO, Google Ads, Meta Ads, and content that connects.',
  },
  {
    step: '03',
    title: 'Rooted in Banda, Serving India',
    text: 'Working directly with founders and teams from Banda, Uttar Pradesh, we have helped businesses, nonprofits, and personal brands reach more people online.',
  },
  {
    step: '04',
    title: 'The Road Ahead',
    text: 'We remain an independent, hands-on consultancy: one point of contact, transparent pricing, and a promise to build, promote, and grow together.',
  },
];

export default function OurStorySection({ variant = 'home' }) {
  const isPage = variant === 'page';

  return (
    <section
      id="our-story"
      className={`relative scroll-mt-20 overflow-hidden py-24 sm:py-32 ${
        isPage ? 'bg-[#F5F7FB]' : 'bg-[#0B1730] text-white'
      }`}
      aria-labelledby="our-story-heading"
    >
      {!isPage && (
        <>
          <div
            className="bg-grid-pattern-dark pointer-events-none absolute inset-0 opacity-40"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#2563EB]/20 blur-[130px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#F59E0B]/10 blur-[110px]"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-24">
              <span
                className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] ${
                  isPage ? 'text-[#2563EB]' : 'text-[#F59E0B]'
                }`}
              >
                <span
                  className={`h-px w-6 ${isPage ? 'bg-[#2563EB]' : 'bg-[#F59E0B]'}`}
                  aria-hidden="true"
                />
                Our Story
              </span>

              <h2
                id="our-story-heading"
                className={`text-balance text-3xl font-extrabold tracking-tight sm:text-5xl ${
                  isPage ? 'text-[#0B1730]' : 'text-white'
                }`}
              >
                Built in Banda. Designed for businesses across India.
              </h2>

              <p
                className={`text-base leading-relaxed ${
                  isPage ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {BRAND_CONFIG.brandName} is the independent digital practice founded by{' '}
                {BRAND_CONFIG.ownerName}, {BRAND_CONFIG.ownerRole} — built on the idea that great
                digital work should be practical, honest, and within reach of every growing
                business.
              </p>
              <p
                className={`text-base leading-relaxed ${
                  isPage ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                From the first conversation to launch day and beyond, you work directly with the
                person building your project. No layers, no jargon — just thoughtful solutions
                that help you build, promote, and grow.
              </p>

              <div
                className={`rounded-2xl p-5 ${
                  isPage
                    ? 'border border-slate-200 bg-white shadow-sm'
                    : 'border border-white/10 bg-white/[0.03]'
                }`}
              >
                <img
                  src={BRAND_CONFIG.logoFullSrc}
                  alt={`${BRAND_CONFIG.brandName} logo`}
                  width="216"
                  height="132"
                  loading="lazy"
                  className="h-24 w-auto rounded-lg bg-white object-contain p-2 sm:h-28"
                />
                <div
                  className={`mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[11px] font-bold uppercase tracking-[0.18em] ${
                    isPage ? 'text-slate-500' : 'text-slate-300'
                  }`}
                >
                  <span>Build.</span>
                  <span>Promote.</span>
                  <span>Grow.</span>
                </div>
              </div>

              {!isPage && (
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B] transition-colors hover:text-white"
                >
                  Read our full story
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              )}
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ol className="space-y-4">
              {CHAPTERS.map((chapter, idx) => (
                <Reveal key={chapter.step} delay={idx * 0.06}>
                  <li
                    className={`group flex gap-5 rounded-2xl p-5 transition-colors duration-300 sm:p-6 ${
                      isPage
                        ? 'border border-slate-200 bg-white hover:border-[#2563EB]/30 hover:shadow-md'
                        : 'border border-white/10 bg-white/[0.04] hover:border-[#F59E0B]/30 hover:bg-white/[0.07]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-extrabold transition-colors duration-300 ${
                        isPage
                          ? 'bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white'
                          : 'border border-white/15 bg-white/5 text-[#F59E0B] group-hover:border-[#F59E0B] group-hover:bg-[#F59E0B] group-hover:text-[#090C14]'
                      }`}
                    >
                      {chapter.step}
                    </span>
                    <div>
                      <h3
                        className={`text-lg font-bold sm:text-xl ${
                          isPage ? 'text-[#0B1730]' : 'text-white'
                        }`}
                      >
                        {chapter.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-sm leading-relaxed sm:text-base ${
                          isPage ? 'text-slate-600' : 'text-slate-300'
                        }`}
                      >
                        {chapter.text}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
