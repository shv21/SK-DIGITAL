import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import Reveal from './Reveal';

export default function TestimonialsSection() {
  // Strictly hide when no genuine client testimonials are supplied
  if (!TESTIMONIALS || TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#F5F7FB] py-16 sm:py-20" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#2563EB]">
            Client Feedback
          </span>
          <h2
            id="testimonials-heading"
            className="mt-2 text-3xl font-extrabold text-[#0B1730] sm:text-4xl"
          >
            What Clients Say
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={`${item.clientName}-${index}`} delay={index * 0.06}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div>
                  <Quote className="h-6 w-6 text-[#F59E0B]" aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{item.feedback}</p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  {item.photo ? (
                    <img
                      src={item.photo}
                      alt={item.clientName}
                      className="h-10 w-10 rounded-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1730] text-xs font-bold text-white">
                      {item.clientName?.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="text-sm font-bold text-[#0B1730]">{item.clientName}</div>
                    <div className="text-xs text-slate-500">
                      {item.businessName}
                      {item.projectRef ? ` • ${item.projectRef}` : ''}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
