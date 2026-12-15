import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ items, headingId = 'faq-heading' }) {
  return (
    <div className="space-y-3" aria-labelledby={headingId}>
      {items.map((item, idx) => (
        <details
          key={item.question || item.q}
          className="faq-item group rounded-2xl border border-slate-200 bg-white transition-colors open:border-[#2563EB]/40 open:shadow-sm"
          open={idx === 0}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#0B1730] select-none sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden">
            <span>{item.question || item.q}</span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#2563EB]"
              aria-hidden="true"
            />
          </summary>
          <div className="px-5 pb-5 pt-0 text-sm leading-relaxed text-slate-600 sm:px-6 sm:pb-6 sm:text-base">
            {item.answer || item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
