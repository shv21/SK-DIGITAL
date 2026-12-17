import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from './Reveal';
import { PACKAGE_GROUPS } from '../data/packages';

function formatINR(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function PackagesSection() {
  const [activeGroupId, setActiveGroupId] = useState(PACKAGE_GROUPS[0].id);
  const activeGroup =
    PACKAGE_GROUPS.find((group) => group.id === activeGroupId) || PACKAGE_GROUPS[0];

  return (
    <section
      id="packages"
      className="bg-[#F5F7FB] py-16 sm:py-24 scroll-mt-16"
      aria-labelledby="packages-heading"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
            Pricing and Packages
          </span>
          <h2
            id="packages-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1730] sm:text-4xl"
          >
            Transparent Digital Marketing Packages
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Seven service categories, three packages each. Every deliverable is listed upfront.
            Choose a plan and we will prepare your scope with the selection ready to send.
          </p>
        </Reveal>

        <div
          className="mt-8 flex flex-wrap gap-2"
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
                className={`rounded-full px-4 py-2 text-xs font-semibold sm:text-sm transition-colors ${
                  active
                    ? 'bg-[#0B1730] text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
                }`}
              >
                {group.title}
              </button>
            );
          })}
        </div>

        <div
          key={activeGroup.id}
          className="mt-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4"
        >
          <h3 className="text-2xl font-extrabold tracking-tight text-[#0B1730]">
            {activeGroup.title}
          </h3>
          <span className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2563EB] ring-1 ring-blue-100">
            {activeGroup.billingLabel}
          </span>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {activeGroup.tiers.map((tier) => {
            const isBestValue = tier.badge === 'Best Value';
            const isRecommended = tier.badge === 'Recommended';
            return (
              <Reveal key={tier.name} className="h-full">
                <article
                  className={`relative flex h-full flex-col rounded-2xl border bg-white p-6 sm:p-7 ${
                    isBestValue
                      ? 'border-[#F59E0B] shadow-md ring-1 ring-[#F59E0B]'
                      : isRecommended
                        ? 'border-[#2563EB] shadow-md ring-1 ring-[#2563EB]'
                        : 'border-slate-200 shadow-sm'
                  }`}
                >
                  {tier.badge && (
                    <span
                      className={`absolute -top-3 right-5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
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
                    <span className="text-3xl font-extrabold tracking-tight text-[#0B1730]">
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
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/contact?service=${encodeURIComponent(activeGroup.title)}`}
                    className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                      tier.badge
                        ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                        : 'border border-slate-300 text-[#0B1730] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white'
                    }`}
                  >
                    Choose This Plan
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 rounded-xl border-l-4 border-[#F59E0B] bg-white px-4 py-3 text-xs leading-relaxed text-slate-600">
          {activeGroup.note}
        </p>
      </div>
    </section>
  );
}
