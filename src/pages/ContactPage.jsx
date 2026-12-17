import { useSearchParams } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import SEO from '../components/SEO';
import ContactForm from '../components/ContactForm';
import SocialLinks from '../components/SocialLinks';
import { BRAND_CONFIG } from '../config/brand';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const defaultService = searchParams.get('service') || '';

  return (
    <>
      <SEO
        title="Contact Us"
        description={`Contact ${BRAND_CONFIG.brandName} (${BRAND_CONFIG.phoneDisplay}) via enquiry form, WhatsApp, or phone to discuss your website, app, or digital marketing project.`}
        path="/contact"
      />

      <section className="page-hero bg-[#0B1730] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
              Get In Touch
            </span>
            <h1 className="text-3xl font-extrabold sm:text-5xl">
              Have a Project in Mind? Let&apos;s Build It.
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Tell us about your business and what you want to achieve. Let&apos;s discuss a
              suitable digital solution.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 space-y-5">
                <h2 className="text-xl font-bold text-[#0B1730]">Direct Contact Channels</h2>

                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 rounded-2xl bg-[#0B1730] p-4 text-white transition-colors hover:bg-[#142B52]"
                >
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold">Chat on WhatsApp</div>
                    <div className="text-xs text-slate-300">
                      Fastest response for project discussions
                    </div>
                  </div>
                </a>

                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 transition-colors hover:border-[#2563EB]/40"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-[#0B1730]">
                      {BRAND_CONFIG.phoneDisplay}
                    </div>
                    <div className="text-xs text-slate-600">Direct phone call</div>
                  </div>
                </a>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-[#0B1730]">{BRAND_CONFIG.location}</div>
                    <div className="text-xs text-slate-600">
                      Serving clients remotely across {BRAND_CONFIG.serviceArea}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <div>
                    <div className="text-sm font-bold text-[#0B1730]">Response Commitment</div>
                    <div className="text-xs text-slate-600">
                      Every enquiry is reviewed personally with a clear next-step reply.
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4">
                  <div className="text-sm font-bold text-[#0B1730]">Follow SK Digital</div>
                  <SocialLinks className="mt-3" tone="light" />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm defaultService={defaultService} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
