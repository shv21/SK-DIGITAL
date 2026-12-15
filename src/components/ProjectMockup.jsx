export default function ProjectMockup({ project, compact = false }) {
  const type = project?.theme?.mockupType || 'clinic';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-200/80 ${
        compact ? 'h-56 sm:h-64' : 'h-72 sm:h-80'
      }`}
      style={{ backgroundColor: project?.theme?.bg || '#F5F7FB' }}
    >
      {/* Subtle decorative corner glow */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: project?.theme?.accent || '#2563EB' }}
      />

      <div className="flex h-full w-full items-center justify-center p-5 sm:p-7">
        {/* Browser Frame */}
        <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            </div>
            <div className="rounded bg-white px-2.5 py-0.5 text-[10px] font-medium text-slate-400 border border-slate-200/70">
              {project.category}
            </div>
          </div>

          {type === 'clinic' && (
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="h-2.5 w-24 rounded bg-[#0B1730]" />
                  <div className="h-2 w-36 rounded bg-slate-200" />
                </div>
                <div className="rounded-md bg-[#2563EB] px-2.5 py-1 text-[10px] font-semibold text-white">
                  Book Visit
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="rounded-lg bg-blue-50 p-2.5">
                  <div className="h-2 w-10 rounded bg-[#2563EB]/70" />
                  <div className="mt-1.5 h-1.5 w-14 rounded bg-slate-300" />
                </div>
                <div className="rounded-lg bg-slate-50 p-2.5">
                  <div className="h-2 w-10 rounded bg-[#0B1730]/60" />
                  <div className="mt-1.5 h-1.5 w-12 rounded bg-slate-300" />
                </div>
                <div className="rounded-lg bg-amber-50 p-2.5">
                  <div className="h-2 w-10 rounded bg-[#F59E0B]" />
                  <div className="mt-1.5 h-1.5 w-14 rounded bg-slate-300" />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2">
                <div className="h-2 w-28 rounded bg-slate-300" />
                <div className="h-2 w-12 rounded bg-[#2563EB]/60" />
              </div>
            </div>
          )}

          {type === 'dashboard' && (
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-2.5 w-28 rounded bg-[#0B1730]" />
                <div className="flex gap-1.5">
                  <span className="h-4 w-10 rounded bg-blue-50" />
                  <span className="h-4 w-10 rounded bg-amber-50" />
                </div>
              </div>
              <div className="space-y-2">
                {[1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                      <span className="h-2 w-24 rounded bg-slate-300" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-semibold text-[#142B52]">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {type === 'seo' && (
            <div className="p-4 space-y-3">
              <div className="rounded-lg border border-slate-200 px-3 py-2 flex items-center justify-between">
                <div className="h-2 w-32 rounded bg-slate-300" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
              </div>
              <div className="space-y-2">
                <div className="h-2.5 w-36 rounded bg-[#2563EB]" />
                <div className="h-1.5 w-full rounded bg-slate-200" />
                <div className="h-1.5 w-4/5 rounded bg-slate-200" />
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="rounded border border-slate-100 bg-slate-50 p-2">
                  <div className="text-[9px] font-semibold text-[#0B1730]">Schema.org</div>
                  <div className="mt-1 h-1.5 w-16 rounded bg-emerald-400/70" />
                </div>
                <div className="rounded border border-slate-100 bg-slate-50 p-2">
                  <div className="text-[9px] font-semibold text-[#0B1730]">FAQ Markup</div>
                  <div className="mt-1 h-1.5 w-16 rounded bg-[#F59E0B]/80" />
                </div>
              </div>
            </div>
          )}

          {type === 'marketing' && (
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 rounded-lg bg-[#0B1730] flex items-center justify-center">
                  <span className="h-4 w-4 rounded-full bg-[#F59E0B]" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <div className="h-2.5 w-32 rounded bg-[#0B1730]" />
                  <div className="h-2 w-24 rounded bg-slate-200" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-blue-50 p-2.5">
                  <div className="h-2 w-14 rounded bg-[#2563EB]" />
                  <div className="mt-1.5 h-1.5 w-10 rounded bg-slate-300" />
                </div>
                <div className="rounded-lg bg-slate-50 p-2.5">
                  <div className="h-2 w-14 rounded bg-[#142B52]" />
                  <div className="mt-1.5 h-1.5 w-10 rounded bg-slate-300" />
                </div>
              </div>
              <div className="h-6 w-full rounded-lg bg-[#2563EB] flex items-center justify-center text-[10px] font-semibold text-white">
                Enquire on WhatsApp
              </div>
            </div>
          )}

          {type === 'social' && (
            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-[#142B52]" />
                  <div className="h-2 w-20 rounded bg-[#0B1730]" />
                </div>
                <span className="rounded bg-amber-100 px-2 py-0.5 text-[9px] font-semibold text-[#0B1730]">
                  Brand Grid
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="aspect-square rounded-lg bg-[#0B1730] p-2 flex flex-col justify-end">
                  <div className="h-1.5 w-8 rounded bg-[#F59E0B]" />
                </div>
                <div className="aspect-square rounded-lg bg-blue-50 p-2 flex flex-col justify-end">
                  <div className="h-1.5 w-8 rounded bg-[#2563EB]" />
                </div>
                <div className="aspect-square rounded-lg bg-slate-100 p-2 flex flex-col justify-end">
                  <div className="h-1.5 w-8 rounded bg-[#142B52]" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
