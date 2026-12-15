import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import ServiceIcon from '../components/ServiceIcon';
import { SERVICES } from '../data/services';
import { BRAND_CONFIG } from '../config/brand';

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Services"
        description="Explore Website Development, App Development, Digital Marketing, Performance Marketing, SEO, GEO Optimization, Meta Ads, Google Ads, and Social Media Management."
        path="/services"
      />

      <section className="bg-[#0B1730] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">
              Our Capabilities
            </span>
            <h1 className="text-3xl font-extrabold sm:text-5xl">
              Digital Solutions Designed Around Your Business
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              From building your online presence to promoting your brand, explore digital solutions
              designed to support your business goals.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <Reveal key={service.slug} delay={Math.min(index * 0.04, 0.24)}>
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1730] text-white transition-colors group-hover:bg-[#2563EB]">
                        <ServiceIcon name={service.iconName} className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-[#F5F7FB] px-3 py-1 text-xs font-semibold text-slate-600">
                        {service.category}
                      </span>
                    </div>

                    <h2 className="mt-5 text-xl font-bold text-[#0B1730]">{service.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      Explore Service
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#0B1730] p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl space-y-2">
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Not sure which service fits your stage?
              </h2>
              <p className="text-sm text-slate-300 sm:text-base">
                Share your goals and we will recommend a clear, practical scope without unnecessary
                add-ons.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Get a Free Consultation
              </Link>
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
