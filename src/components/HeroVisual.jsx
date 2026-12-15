import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, CheckCircle2, Globe, Smartphone } from 'lucide-react';

export default function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();

  const Wrapper = prefersReducedMotion ? 'div' : motion.div;
  const wrapperProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <Wrapper {...wrapperProps} className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div className="rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 shadow-xl sm:p-6">
        {/* Desktop Website Browser Window */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 bg-[#0B1730] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            </div>
            <div className="flex items-center gap-1.5 rounded bg-white/10 px-3 py-0.5 text-[11px] font-medium text-slate-200">
              <Globe className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
              <span>Enterprise Web Architecture</span>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-300">
              Live
            </span>
          </div>

          <div className="grid gap-4 p-5 sm:grid-cols-12">
            <div className="sm:col-span-7 space-y-3">
              <span className="inline-block rounded bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                Custom Web &amp; App Engineering
              </span>
              <div className="space-y-2">
                <div className="h-3 w-5/6 rounded bg-[#0B1730]" />
                <div className="h-3 w-2/3 rounded bg-[#142B52]/80" />
                <div className="h-2 w-full rounded bg-slate-200" />
                <div className="h-2 w-4/5 rounded bg-slate-200" />
              </div>
              <div className="flex gap-2 pt-1">
                <span className="rounded-md bg-[#2563EB] px-3 py-1.5 text-[11px] font-semibold text-white">
                  Consult Now
                </span>
                <span className="rounded-md border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-[#0B1730]">
                  Scope
                </span>
              </div>
            </div>

            {/* Marketing Analytics Card */}
            <div className="sm:col-span-5 rounded-lg border border-slate-200 bg-[#F5F7FB] p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#0B1730]">Growth &amp; SEO</span>
                <BarChart3 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              </div>
              <div className="mt-3 flex items-end gap-1.5 h-14">
                <div className="w-1/5 rounded-t bg-blue-200 h-5" />
                <div className="w-1/5 rounded-t bg-blue-300 h-8" />
                <div className="w-1/5 rounded-t bg-[#2563EB]/75 h-10" />
                <div className="w-1/5 rounded-t bg-[#2563EB] h-12" />
                <div className="w-1/5 rounded-t bg-[#F59E0B] h-14" />
              </div>
              <div className="mt-2 text-[10px] font-medium text-slate-500">
                Search • Meta • Google Ads
              </div>
            </div>
          </div>
        </div>

        {/* Lower Split: Mobile App Mockup + Delivery Standards */}
        <div className="mt-4 grid gap-4 sm:grid-cols-12">
          <div className="sm:col-span-6 rounded-xl bg-[#0B1730] p-4 text-white">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                <Smartphone className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                Mobile Application UI
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-3 space-y-2 rounded-lg bg-[#142B52] p-3">
              <div className="h-2 w-20 rounded bg-white/80" />
              <div className="h-1.5 w-32 rounded bg-slate-300/40" />
              <div className="mt-2 grid grid-cols-2 gap-2">
                <span className="rounded bg-white/10 px-2 py-1 text-center text-[10px]">
                  Fast UI
                </span>
                <span className="rounded bg-[#2563EB] px-2 py-1 text-center text-[10px] font-semibold">
                  WhatsApp
                </span>
              </div>
            </div>
          </div>

          <div className="sm:col-span-6 rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-center">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#142B52]">
              Engineering Standards
            </div>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#172033]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>Responsive across all devices</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>SEO &amp; GEO ready structure</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>Direct WhatsApp &amp; form leads</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
