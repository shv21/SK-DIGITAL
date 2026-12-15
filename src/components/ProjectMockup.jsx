export default function ProjectMockup({ project, size = 'md' }) {
  const type = project?.theme?.mockupType || 'clinic';
  const heightClass =
    size === 'lg'
      ? 'h-80 sm:h-[26rem]'
      : size === 'sm'
        ? 'h-56 sm:h-64'
        : 'h-68 sm:h-80';

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-slate-200/80 transition-colors ${heightClass}`}
      style={{ backgroundColor: project?.theme?.bg || '#F5F7FB' }}
    >
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-20 blur-3xl transition-transform duration-500 group-hover:scale-110"
        style={{ backgroundColor: project?.theme?.accent || '#2563EB' }}
      />

      <div className="flex h-full w-full items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-lg overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.015]">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            </div>
            <div className="rounded bg-white px-2.5 py-0.5 text-[10px] font-semibold text-slate-500 border border-slate-200/80">
              {project.category}
            </div>
          </div>

          {type === 'clinic' && (
            <div className="p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="space-y-1.5">
                  <div className="h-3 w-28 rounded bg-[#0B1730]" />
                  <div className="h-2 w-40 rounded bg-slate-200" />
                </div>
                <div className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-[10px] font-semibold text-white">
                  Book Visit
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2.5 pt-1">
                <div className="rounded-xl bg-blue-50 p-3">
                  <div className="h-2 w-12 rounded bg-[#2563EB]/80" />
                  <div className="mt-2 h-1.5 w-16 rounded bg-slate-300" />
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="h-2 w-12 rounded bg-[#0B1730]/70" />
                  <div className="mt-2 h-1.5 w-14 rounded bg-slate-300" />
                </div>
                <div className="rounded-xl bg-amber-50 p-3">
                  <div className="h-2 w-12 rounded bg-[#F59E0B]" />
                  <div className="mt-2 h-1.5 w-16 rounded bg-slate-300" />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3.5 py-2.5">
                <div className="h-2 w-32 rounded bg-slate-300" />
                <div className="h-2 w-14 rounded bg-[#2563EB]/60" />
              </div>
            </div>
          )}

          {type === 'dashboard' && (
            <div className="p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="h-3 w-32 rounded bg-[#0B1730]" />
                <div className="flex gap-1.5">
                  <span className="h-4 w-12 rounded bg-blue-50" />
                  <span className="h-4 w-12 rounded bg-amber-50" />
                </div>
              </div>
              <div className="space-y-2">
                {[1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-xl border border-slate-100 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                      <span className="h-2 w-28 rounded bg-slate-300" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[9px] font-semibold text-[#142B52]">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {type === 'seo' && (
            <div className="p-5 space-y-3.5">
              <div className="rounded-xl border border-slate-200 px-3.5 py-2.5 flex items-center justify-between">
                <div className="h-2 w-36 rounded bg-slate-300" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
              </div>
              <div className="space-y-2">
                <div className="h-3 w-40 rounded bg-[#2563EB]" />
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-4/5 rounded bg-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                  <div className="text-[10px] font-semibold text-[#0B1730]">Schema.org</div>
                  <div className="mt-1.5 h-1.5 w-16 rounded bg-emerald-500/70" />
                </div>
                <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
                  <div className="text-[10px] font-semibold text-[#0B1730]">FAQ Markup</div>
                  <div className="mt-1.5 h-1.5 w-16 rounded bg-[#F59E0B]/80" />
                </div>
              </div>
            </div>
          )}

          {type === 'marketing' && (
            <div className="p-5 space-y-3.5">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 rounded-xl bg-[#0B1730] flex items-center justify-center">
                  <span className="h-4 w-4 rounded-full bg-[#F59E0B]" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="h-3 w-36 rounded bg-[#0B1730]" />
                  <div className="h-2 w-24 rounded bg-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-blue-50 p-3">
                  <div className="h-2 w-16 rounded bg-[#2563EB]" />
                  <div className="mt-2 h-1.5 w-12 rounded bg-slate-300" />
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="h-2 w-16 rounded bg-[#142B52]" />
                  <div className="mt-2 h-1.5 w-12 rounded bg-slate-300" />
                </div>
              </div>
              <div className="h-7 w-full rounded-xl bg-[#2563EB] flex items-center justify-center text-[10px] font-semibold text-white">
                Enquire on WhatsApp
              </div>
            </div>
          )}

          {type === 'social' && (
            <div className="p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-[#142B52]" />
                  <div className="h-2.5 w-24 rounded bg-[#0B1730]" />
                </div>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[9px] font-semibold text-[#0B1730]">
                  Brand Grid
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div className="aspect-square rounded-xl bg-[#0B1730] p-2.5 flex flex-col justify-end">
                  <div className="h-1.5 w-9 rounded bg-[#F59E0B]" />
                </div>
                <div className="aspect-square rounded-xl bg-blue-50 p-2.5 flex flex-col justify-end">
                  <div className="h-1.5 w-9 rounded bg-[#2563EB]" />
                </div>
                <div className="aspect-square rounded-xl bg-slate-100 p-2.5 flex flex-col justify-end">
                  <div className="h-1.5 w-9 rounded bg-[#142B52]" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
