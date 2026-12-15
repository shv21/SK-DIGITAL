import { motion, useReducedMotion } from 'framer-motion';
import { BarChart3, CheckCircle2, Globe, Smartphone, Sparkles } from 'lucide-react';

export default function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();

  const Wrapper = prefersReducedMotion ? 'div' : motion.div;
  const wrapperProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <Wrapper {...wrapperProps} className="relative mx-auto w-full max-w-xl lg:max-w-none">
      {/* Subtle Background Glows */}
      <div className="pointer-events-none absolute -right-6 -top-8 h-56 w-56 rounded-full bg-[#2563EB]/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-8 left-4 h-48 w-48 rounded-full bg-[#F59E0B]/12 blur-3xl" />

      <div className="relative rounded-3xl border border-slate-200/90 bg-white/90 p-4 shadow-xl ring-1 ring-slate-900/5 backdrop-blur sm:p-6">
        {/* Main Website Browser Mockup */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 bg-[#0B1730] px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            </div>
            <div className="flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1 text-[11px] font-medium text-slate-200">
              <Globe className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
              <span>Responsive Web Architecture</span>
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-300">
              HTTPS
            </span>
          </div>

          <div className="grid gap-4 p-4 sm:grid-cols-12 sm:p-5">
            <div className="sm:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#2563EB]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Custom Digital Solution
              </span>
              <div className="space-y-2">
                <div className="h-3.5 w-4/5 rounded-md bg-[#0B1730]" />
                <div className="h-3.5 w-3/5 rounded-md bg-[#142B52]/80" />
                <div className="h-2 w-full rounded bg-slate-200" />
                <div className="h-2 w-5/6 rounded bg-slate-200" />
              </div>
              <div className="flex items-center gap-2 pt-1">
                <span className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-[11px] font-semibold text-white">
                  Start Project
                </span>
                <span className="rounded-lg border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-[#172033]">
                  View Scope
                </span>
              </div>
            </div>

            {/* Embedded Analytics Preview */}
            <div className="sm:col-span-5 rounded-xl border border-slate-100 bg-[#F5F7FB] p-3.5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#0B1730]">Search &amp; Ads</span>
                <BarChart3 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              </div>
              <div className="mt-3 flex items-end gap-1.5 h-16">
                <div className="w-1/5 rounded-t bg-blue-200 h-6" />
                <div className="w-1/5 rounded-t bg-blue-300 h-9" />
                <div className="w-1/5 rounded-t bg-[#2563EB]/70 h-11" />
                <div className="w-1/5 rounded-t bg-[#2563EB] h-14" />
                <div className="w-1/5 rounded-t bg-[#F59E0B] h-16" />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-500">
                <span>SEO • Meta • Google</span>
                <span className="font-semibold text-[#0B1730]">Tracked</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Row: Mobile App Card + Engineering Checklist */}
        <div className="mt-4 grid gap-4 sm:grid-cols-12">
          {/* Mobile App Mockup */}
          <div className="sm:col-span-6 rounded-2xl border border-slate-200 bg-[#0B1730] p-4 text-white shadow-sm">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                <Smartphone className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
                Mobile-First Experience
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
            </div>
            <div className="mt-3 space-y-2 rounded-xl bg-[#142B52] p-3">
              <div className="flex items-center justify-between">
                <div className="h-2 w-20 rounded bg-white/80" />
                <div className="h-2 w-8 rounded bg-[#F59E0B]" />
              </div>
              <div className="h-2 w-32 rounded bg-slate-300/40" />
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white/10 p-2 text-[10px] text-slate-200">
                  Clean UI
                </div>
                <div className="rounded-lg bg-[#2563EB] p-2 text-[10px] font-semibold text-white">
                  WhatsApp CTA
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Standards Card */}
          <div className="sm:col-span-6 rounded-2xl border border-slate-200 bg-[#F5F7FB] p-4 flex flex-col justify-between">
            <div className="text-xs font-bold uppercase tracking-wider text-[#142B52]">
              Built With Clarity
            </div>
            <ul className="mt-2.5 space-y-2 text-xs text-[#172033]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>Mobile-responsive layouts</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>SEO &amp; GEO ready structure</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>Direct WhatsApp conversion</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
