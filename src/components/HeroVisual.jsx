import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { BarChart3, Globe, Layers, Smartphone } from 'lucide-react';

export default function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const yLayerSlow = useTransform(scrollY, [0, 500], [0, prefersReducedMotion ? 0 : 28]);
  const yLayerFast = useTransform(scrollY, [0, 500], [0, prefersReducedMotion ? 0 : -24]);

  return (
    <div className="relative mx-auto w-full max-w-2xl lg:max-w-none">
      {/* Ambient Accent Orbs */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-72 w-72 rounded-full bg-[#2563EB]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 left-6 h-56 w-56 rounded-full bg-[#F59E0B]/15 blur-3xl" />

      <div className="relative grid gap-4 sm:grid-cols-12 items-center">
        {/* Main Layered Browser Interface */}
        <motion.div
          style={{ y: yLayerSlow }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="sm:col-span-10 sm:col-start-2 overflow-hidden rounded-2xl border border-white/15 bg-[#142B52]/90 shadow-2xl backdrop-blur-sm"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0B1730]/90 px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300">
              <Globe className="h-3 w-3 text-[#2563EB]" aria-hidden="true" />
              <span>skdigitaltechnologies.in</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#F59E0B]">
              Studio
            </span>
          </div>

          <div className="p-5 sm:p-7 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2.5 flex-1">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  Digital Experience Architecture
                </div>
                <div className="h-4 w-3/4 rounded bg-white/90" />
                <div className="h-4 w-1/2 rounded bg-white/40" />
              </div>
              <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-lg">
                <BarChart3 className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>

            {/* Layered Analytics & Campaign Bars */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-white/10 bg-[#0B1730]/70 p-3.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Web</div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-4/5 rounded-full bg-[#2563EB]" />
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0B1730]/70 p-3.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Apps</div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/4 rounded-full bg-white/80" />
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0B1730]/70 p-3.5">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Growth</div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-5/6 rounded-full bg-[#F59E0B]" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Overlapping Mobile App Frame */}
        <motion.div
          style={{ y: yLayerFast }}
          initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="sm:col-span-6 sm:col-start-1 sm:-mt-10 z-10 rounded-2xl border border-white/15 bg-[#0B1730] p-4 shadow-2xl ring-1 ring-black/20"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
              <Smartphone className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              Mobile Interface
            </span>
            <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
              Responsive
            </span>
          </div>
          <div className="mt-3 space-y-2 rounded-xl bg-white/5 p-3">
            <div className="h-2 w-24 rounded bg-white/80" />
            <div className="h-1.5 w-36 rounded bg-white/30" />
            <div className="mt-2 flex gap-2">
              <span className="rounded-md bg-[#2563EB] px-2.5 py-1 text-[10px] font-semibold text-white">
                Explore
              </span>
              <span className="rounded-md border border-white/15 px-2.5 py-1 text-[10px] text-slate-200">
                WhatsApp
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Accent Readout */}
        <motion.div
          style={{ y: yLayerFast }}
          initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="sm:col-span-6 sm:col-start-7 sm:-mt-6 rounded-2xl border border-white/15 bg-[#142B52] p-4 shadow-xl"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-300">
            <span>SEO • GEO • Paid Media</span>
            <span className="h-2 w-2 rounded-full bg-[#F59E0B]" />
          </div>
          <div className="mt-3 flex items-end gap-1.5 h-12">
            <div className="w-1/6 rounded-t bg-white/20 h-4" />
            <div className="w-1/6 rounded-t bg-white/30 h-6" />
            <div className="w-1/6 rounded-t bg-[#2563EB]/70 h-8" />
            <div className="w-1/6 rounded-t bg-[#2563EB] h-10" />
            <div className="w-1/6 rounded-t bg-[#F59E0B]/80 h-11" />
            <div className="w-1/6 rounded-t bg-[#F59E0B] h-12" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
