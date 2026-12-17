import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, IndianRupee } from 'lucide-react';
import Reveal from './Reveal';
import { PACKAGE_GROUPS } from '../data/packages';

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function PackagesSection() {
  const [activeGroupId, setActiveGroupId] = useState(PACKAGE_GROUPS[0].id);
  const prefersReducedMotion = useReducedMotion();
  const activeGroup =
    PACKAGE_GROUPS.find((group) => group.id === activeGroupId) || PACKAGE_GROUPS[0];

  return (
    <section
      id="packages"
      className="relative overflow-hidden bg-[#F5F7FB] py-20 sm:py-28 scroll-mt-16"
      aria-labelledby="packages-heading"
    >
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-[#2563EB]/10 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-[#F59E0B]/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                <span className="h-px w-6 bg-[#2563EB]" aria-hidden="true" />
                Pricing and Packages
              </span>
              <h2
                id="packages-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
              >
                Transparent Digital Marketing Packages
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Seven service categories, three packages each. Every deliverable is listed upfront.
                Choose a plan and we will prepare your scope with the selection ready to send.
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1730] shadow-sm sm:self-auto">
              <IndianRupee className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              All prices in INR
            </div>
          </div>
        </Reveal>

        <div
          className="thin-scrollbar mt-10 flex w-full gap-1.5 overflow-x-auto rounded-2xl border border-slate-200 bg-white/80 p-2 shadow-sm backdrop-blur"
          role="group"
          aria-label="Select a package category"
        >
          {PACKAGE_GROUPS.map((group) => {
            const active = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroupId(group.id)}
                aria-pressed={active}
                className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                  active
                    ? 'bg-[#0B1730] text-white shadow-md'
                    : 'text-slate-600 hover:bg-[#F5F7FB] hover:text-[#0B1730]'
                }`}
              >
                {group.title}
              </button>
            );
          })}
        </div>

        <motion.div
          key={activeGroup.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <h3 className="text-2xl font-extrabold tracking-tight text-[#0B1730]">
              {activeGroup.title}
            </h3>
            <span className="rounded-full border border-blue-100 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2563EB]">
              {activeGroup.billingLabel}
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {activeGroup.tiers.map((tier) => {
              const isBestValue = tier.badge === 'Best Value';
              const isRecommended = tier.badge === 'Recommended';
              return (
                <Reveal key={tier.name} className="h-full">
                  <article
                    className={`group relative flex h-full flex-col rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${
                      isBestValue
                        ? 'border-[#F59E0B] shadow-md ring-1 ring-[#F59E0B]'
                        : isRecommended
                          ? 'border-[#2563EB] shadow-md ring-1 ring-[#2563EB]'
                          : 'border-slate-200 shadow-sm hover:border-slate-300'
                    }`}
                  >
                    {tier.badge && (
                      <span
                        className={`absolute -top-3 right-5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm ${
                          isBestValue
                            ? 'bg-[#F59E0B] text-[#0B1730]'
                            : 'bg-[#2563EB] text-white'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    )}

                    <h4 className="text-lg font-bold text-[#0B1730]">{tier.name}</h4>

                    <div className="mt-3 flex items-baseline gap-1.5">
                      <span className="text-[2rem] font-extrabold tracking-tight text-[#0B1730] tabular-nums">
                        {formatINR(tier.price)}
                      </span>
                      {tier.period && (
                        <span className="text-sm font-medium text-slate-500">{tier.period}</span>
                      )}
                    </div>
                    <p className="mt-1 text-xs font-medium text-slate-500">{tier.billingNote}</p>

                    <ul className="mt-5 flex-1 space-y-3 border-t border-slate-100 pt-5">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                        >
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB] transition-colors duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/contact?service=${encodeURIComponent(activeGroup.title)}`}
                      className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                        tier.badge
                          ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8] hover:shadow-[0_8px_20px_rgba(37,99,235,0.35)]'
                          : 'border border-slate-300 text-[#0B1730] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white'
                      }`}
                    >
                      Choose This Plan
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-7 flex items-start gap-3 rounded-xl border border-slate-200 border-l-4 border-l-[#F59E0B] bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
            {activeGroup.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
