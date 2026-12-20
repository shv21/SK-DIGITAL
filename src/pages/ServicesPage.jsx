import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import ServiceIcon from '../components/ServiceIcon';
import ServiceHeroBackdrop from '../components/ServiceHeroBackdrop';
import PackagesSection from '../components/PackagesSection';
import { SERVICES } from '../data/services';
import { BRAND_CONFIG } from '../config/brand';

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Services"
        description="Explore Website Development, App Development, Digital Marketing, Performance Marketing, SEO, GEO Optimization, Meta Ads, Google Ads, Social Media Management, Email Marketing, Content Marketing, and Analytics services."
        path="/services"
      />

      <section className="page-hero bg-[#0B1730] py-16 text-white sm:py-24">
        <ServiceHeroBackdrop slug="all" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
              What We Do
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Services Built Around Clarity &amp; Growth
            </h1>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              We bring together design, development and digital marketing to help businesses
              establish and grow their digital presence.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {SERVICES.map((service, index) => {
              const num = String(index + 1).padStart(2, '0');
              return (
                <Reveal key={service.slug} delay={Math.min(index * 0.03, 0.2)}>
                  <article className="grid gap-6 py-10 lg:grid-cols-12 lg:items-center lg:gap-10">
                    <div className="lg:col-span-5 flex items-start gap-5">
                      <span className="text-sm font-bold tracking-widest text-[#2563EB] pt-1">
                        {num}
                      </span>
                      <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                          <ServiceIcon name={service.iconName} className="h-4 w-4 text-[#F59E0B]" />
                          <span>{service.category}</span>
                        </div>
                        <h2 className="text-2xl font-extrabold tracking-tight text-[#0B1730] sm:text-3xl">
                          <Link
                            to={`/services/${service.slug}`}
                            className="hover:text-[#2563EB] transition-colors"
                          >
                            {service.title}
                          </Link>
                        </h2>
                      </div>
                    </div>

                    <div className="lg:col-span-5 space-y-3">
                      <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                        {service.shortDescription}
                      </p>
                      <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                        {service.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700"
                          >
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-2 lg:text-right">
                      <Link
                        to={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0B1730] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
                      >
                        <span>Explore</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <PackagesSection />

      <section className="bg-[#F5F7FB] py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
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
                className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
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
