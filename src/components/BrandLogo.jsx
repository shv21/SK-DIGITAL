import { BRAND_CONFIG } from '../config/brand';

export default function BrandLogo({ dark = false, showTagline = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <img
        src={BRAND_CONFIG.logoSrc}
        alt={`${BRAND_CONFIG.brandName} logo`}
        width="155"
        height="69"
        className="h-8 w-auto shrink-0 object-contain drop-shadow-sm sm:h-9"
      />
      <span className="flex flex-col leading-tight">
        <span
          className={`font-[var(--font-heading)] text-[15px] font-extrabold tracking-tight sm:text-lg ${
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
