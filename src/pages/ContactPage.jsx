import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import ContactForm from '../components/ContactForm';
import SocialLinks from '../components/SocialLinks';
import { BRAND_CONFIG } from '../config/brand';

const NEXT_STEPS = [
  {
    num: '01',
    title: 'Share your brief',
    text: 'Tell us about your business, goals, and what you need.',
  },
  {
    num: '02',
    title: 'Get a clear reply',
    text: 'We review your requirements and reply with the next steps.',
  },
  {
    num: '03',
    title: 'Plan and build',
    text: 'Once aligned, we set milestones and start building.',
  },
];

function QuickNote() {
  const [note, setNote] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = note.trim()
      ? `Hi Shubham, ${note.trim()}`
      : 'Hi Shubham, I would like to discuss a new project.';
    const url = BRAND_CONFIG.getWhatsAppUrl(text);
    setWhatsappUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md">
      <label
        htmlFor="quick-note"
        className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500"
      >
        Quick message
      </label>
      <div className="mt-3 flex items-center gap-3 border-b border-[#0B1730]/25 pb-3 transition-colors focus-within:border-[#2563EB]">
        <input
          id="quick-note"
          type="text"
          value={note}
          onChange={(e) => {
            setNote(e.target.value);
            setWhatsappUrl('');
          }}
          placeholder="What do you want to build?"
          className="min-w-0 flex-1 bg-transparent py-1 text-base text-[#0B1730] placeholder:text-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Send quick message on WhatsApp"
          className="group flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#0B1730]/20 text-[#0B1730] transition-all duration-300 hover:border-[#0B1730] hover:bg-[#0B1730] hover:text-white"
        >
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
      <p className="mt-2.5 text-xs text-slate-500">
        Opens WhatsApp with your message ready to send.
      </p>
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#128C7E] underline underline-offset-4 hover:text-[#0e7566]"
        >
          Open WhatsApp
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      )}
    </form>
  );
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get('service') || '';

  return (
    <>
      <SEO
        title="Contact Us"
        description={`Contact ${BRAND_CONFIG.brandName} (${BRAND_CONFIG.phoneDisplay}, ${BRAND_CONFIG.email}) via WhatsApp, phone, email, or the project enquiry form to discuss your website, app, or digital marketing project.`}
        path="/contact"
      />

      {/* EDITORIAL CONTACT INTRO */}
      <section className="relative overflow-hidden bg-[#F6F3EC] text-[#0B1730]">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(11,23,48,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,23,48,0.05) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#F59E0B]/10 blur-[120px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#0B1730]/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
              Available for new projects
            </span>
            <a
              href="#enquiry"
              aria-label="Jump to the project enquiry form"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-[#0B1730]/25 text-[#0B1730] transition-all duration-300 hover:border-[#0B1730] hover:bg-[#0B1730] hover:text-white sm:h-14 sm:w-14"
            >
              <ArrowDownRight
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="mt-14 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                <span className="h-px w-6 bg-[#F59E0B]" aria-hidden="true" />
                Contact
              </span>

              <h1 className="font-editorial mt-5 text-[clamp(3.6rem,8.4vw,7.5rem)] leading-[0.88] tracking-[-0.03em] text-[#0B1730]">
                <span className="block">Want to</span>
                <span className="block">start</span>
                <span className="block italic text-[#2563EB]">a new</span>
                <span className="block">
                  project<span className="text-[#F59E0B]">?</span>
                </span>
              </h1>

              <p className="mt-8 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
                Or just say hello — tell us what you&apos;re building and we&apos;ll take it from
                there.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="#enquiry"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0B1730] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2563EB]"
                >
                  Start a project
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#0B1730] underline decoration-[#0B1730]/30 underline-offset-4 transition-colors hover:text-[#2563EB] hover:decoration-[#2563EB]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Or message on WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="space-y-8 lg:border-l lg:border-[#0B1730]/10 lg:pl-10">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                    Call / WhatsApp
                  </p>
                  <a
                    href={BRAND_CONFIG.phoneHref}
                    className="group mt-3 flex items-center justify-between gap-4 border-b border-[#0B1730]/20 pb-3 transition-colors hover:border-[#2563EB]"
                  >
                    <span className="font-editorial text-2xl text-[#0B1730] transition-colors group-hover:text-[#2563EB] sm:text-3xl">
                      {BRAND_CONFIG.phoneDisplay}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#0B1730]/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </a>
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
                    <a
                      href={BRAND_CONFIG.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-[#0B1730] transition-colors hover:text-[#2563EB]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </a>
                    <a
                      href={BRAND_CONFIG.phoneHref}
                      className="inline-flex items-center gap-2 font-semibold text-[#0B1730] transition-colors hover:text-[#2563EB]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
                    Email
                  </p>
                  <a
                    href={BRAND_CONFIG.emailHref}
                    className="group mt-3 flex items-center justify-between gap-4 border-b border-[#0B1730]/20 pb-3 transition-colors hover:border-[#2563EB]"
                  >
                    <span className="break-all font-editorial text-xl text-[#0B1730] transition-colors group-hover:text-[#2563EB] sm:text-2xl">
                      {BRAND_CONFIG.email}
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#0B1730]/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB]"
                      aria-hidden="true"
                    />
                  </a>
                  <p className="mt-3 inline-flex items-center gap-2 text-xs text-slate-500">
                    <Mail className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                    Share your brief by email — we reply personally.
                  </p>
                </div>

                <div className="flex items-start gap-3 border-t border-[#0B1730]/10 pt-6">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <div className="text-sm leading-relaxed text-slate-600">
                    <span className="block font-semibold text-[#0B1730]">
                      {BRAND_CONFIG.location}
                    </span>
                    Serving clients across {BRAND_CONFIG.serviceArea}
                  </div>
                </div>

                <div className="border-t border-[#0B1730]/10 pt-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                    Follow
                  </p>
                  <SocialLinks variant="editorial" className="mt-4" />
                </div>

                <div className="border-t border-[#0B1730]/10 pt-6">
                  <QuickNote />
                </div>

                <p className="inline-flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
                  Every enquiry is reviewed personally.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROJECT ENQUIRY FORM */}
      <section id="enquiry" className="scroll-mt-24 bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                  <span className="h-px w-6 bg-[#2563EB]" aria-hidden="true" />
                  Project enquiry
                </span>
                <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-[#0B1730] sm:text-5xl">
                  Tell us a little{' '}
                  <span className="font-editorial font-normal italic text-[#2563EB]">
                    about it.
                  </span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Share the essentials below. Your enquiry opens in WhatsApp, ready for you to
                  send directly to Shubham.
                </p>

                <ol className="mt-8 space-y-5 border-t border-slate-200 pt-8">
                  {NEXT_STEPS.map((step) => (
                    <li key={step.num} className="flex gap-4">
                      <span className="font-editorial text-xl text-[#F59E0B]">{step.num}</span>
                      <div>
                        <h3 className="text-sm font-bold text-[#0B1730]">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={BRAND_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-bold text-[#0B1730] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={BRAND_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-bold text-[#0B1730] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call
                  </a>
                  <a
                    href={BRAND_CONFIG.emailHref}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-xs font-bold text-[#0B1730] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Email
                  </a>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-8">
              <ContactForm defaultService={defaultService} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
