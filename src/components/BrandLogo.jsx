import { BRAND_CONFIG } from '../config/brand';

export default function BrandLogo({ dark = false, showTagline = false }) {
  return (
    <span className="inline-flex items-center gap-3">
      <img
        src={BRAND_CONFIG.logoSrc}
        alt={`${BRAND_CONFIG.brandName} logo`}
        width="40"
        height="40"
        className="h-10 w-10 shrink-0 rounded-xl object-contain shadow-sm"
      />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-[var(--font-heading)] text-base font-extrabold tracking-tight sm:text-lg ${
            dark ? 'text-white' : 'text-[#0B1730]'
          }`}
        >
          {BRAND_CONFIG.brandName}
        </span>
        {showTagline && (
          <span
            className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
              dark ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {BRAND_CONFIG.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
