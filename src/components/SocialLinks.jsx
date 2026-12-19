import { Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const ICONS = {
  Instagram,
  Facebook,
  YouTube: Youtube,
  LinkedIn: Linkedin,
};

export default function SocialLinks({ className = '', tone = 'dark', variant = 'pills' }) {
  const isDark = tone === 'dark';

  if (variant === 'icons') {
    return (
      <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
        {BRAND_CONFIG.socialLinks.map((social) => {
          const Icon = ICONS[social.name] || Instagram;
          return (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${BRAND_CONFIG.brandName} on ${social.name}`}
              title={social.name}
              className={`group inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-0.5 ${
                isDark
                  ? 'border-white/15 bg-white/5 text-slate-200 hover:border-[#F59E0B] hover:bg-[#F59E0B] hover:text-[#090C14]'
                  : 'border-slate-200 bg-white text-[#0B1730] shadow-sm hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white'
              }`}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          );
        })}
      </div>
    );
  }

  if (variant === 'editorial') {
    return (
      <div className={`grid grid-cols-2 gap-x-6 gap-y-3 ${className}`}>
        {BRAND_CONFIG.socialLinks.map((social) => {
          const Icon = ICONS[social.name] || Instagram;
          return (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${BRAND_CONFIG.brandName} on ${social.name}`}
              className="group inline-flex items-center gap-2.5 text-sm font-medium text-[#0B1730] transition-colors hover:text-[#2563EB]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#0B1730]/15 transition-colors group-hover:border-[#2563EB]/40 group-hover:bg-[#2563EB]/5">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              {social.name}
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {BRAND_CONFIG.socialLinks.map((social) => {
        const Icon = ICONS[social.name] || Instagram;
        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${BRAND_CONFIG.brandName} on ${social.name}`}
            className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
              isDark
                ? 'border-white/15 bg-white/5 text-slate-200 hover:border-[#F59E0B]/50 hover:bg-white/10 hover:text-white'
                : 'border-slate-200 bg-white text-[#0B1730] hover:border-[#2563EB]/40 hover:shadow-sm'
            }`}
          >
            <Icon
              className={`h-4 w-4 transition-colors ${
                isDark
                  ? 'text-[#F59E0B]'
                  : 'text-[#2563EB] group-hover:text-[#0B1730]'
              }`}
              aria-hidden="true"
            />
            {social.name}
          </a>
        );
      })}
    </div>
  );
}
