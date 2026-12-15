import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import Reveal from '../Reveal';
import ServiceIcon from '../ServiceIcon';
import { SERVICES } from '../../data/services';

export default function ServicesShowcase() {
  const [selectedSlug, setSelectedSlug] = useState(SERVICES[0].slug);
  const activeService = SERVICES.find((s) => s.slug === selectedSlug) || SERVICES[0];

  return (
    <section className="bg-[#F5F7FB] py-20 sm:py-24" aria-labelledby="our-services-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
              Full-Spectrum Capabilities
            </span>
            <h2
              id="our-services-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
            >
              Our Digital Services.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Everything your business needs to establish, improve and grow its digital presence.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
          >
            Explore All Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Interactive Service Selector */}
          <div className="lg:col-span-5 space-y-2">
            {SERVICES.map((service, index) => {
              const active = service.slug === activeService.slug;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => setSelectedSlug(service.slug)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all ${
                    active
                      ? 'border-[#2563EB] bg-[#0B1730] text-white shadow-sm'
                      : 'border-slate-200 bg-white text-[#172033] hover:border-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`text-xs font-bold ${
                        active ? 'text-[#F59E0B]' : 'text-slate-400'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-bold sm:text-base">{service.title}</span>
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${active ? 'text-[#F59E0B]' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Right Detailed Service Panel */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                      <ServiceIcon name={activeService.iconName} className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                        {activeService.category}
                      </span>
                      <h3 className="text-2xl font-extrabold text-[#0B1730]">
                        {activeService.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-base leading-relaxed text-slate-600">{activeService.overview}</p>

                <div className="grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1730]">
                      <ShieldAlert className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                      Problems Solved
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {activeService.problemsSolved.slice(0, 3).map((item) => (
                        <li key={item} className="text-xs leading-relaxed text-slate-600">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1730]">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      What You Receive
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {activeService.deliverables.slice(0, 3).map((item) => (
                        <li key={item} className="text-xs leading-relaxed text-slate-600">
                          ✓ {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
                <Link
                  to={`/services/${activeService.slug}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Explore {activeService.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={`/contact?service=${encodeURIComponent(activeService.title)}`}
                  className="text-sm font-semibold text-[#0B1730] hover:text-[#2563EB]"
                >
                  Request a Consultation →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
