import { Instagram, Facebook, Youtube } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

const ICONS = {
  Instagram,
  Facebook,
  YouTube: Youtube,
};

export default function SocialLinks({ className = '', tone = 'dark' }) {
  const isDark = tone === 'dark';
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
