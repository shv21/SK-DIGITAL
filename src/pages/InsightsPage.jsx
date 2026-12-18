import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import ServiceHeroBackdrop from '../components/ServiceHeroBackdrop';
import { INSIGHT_CATEGORIES, INSIGHTS } from '../data/insights';

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? INSIGHTS
      : INSIGHTS.filter((item) => item.category === activeCategory);

  return (
    <>
      <SEO
        title="Insights & Journal"
        description="Articles and practical perspectives on website development, SEO, GEO optimization, digital marketing, and business growth."
        path="/insights"
      />

      <section className="page-hero bg-[#0B1730] py-16 text-white sm:py-24">
        <ServiceHeroBackdrop slug="page:insights" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
            Insights &amp; Journal
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Ideas for a Digital World.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Practical guides on web architecture, search visibility, and digital growth for
            modern businesses.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7FB] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter insights">
            {INSIGHT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-xs font-semibold sm:text-sm transition-colors ${
                    active
                      ? 'bg-[#0B1730] text-white'
                      : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {filtered.map((article, index) => (
              <Reveal key={article.slug} delay={index * 0.05}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#2563EB]">{article.category}</span>
                      <span className="text-slate-400">{article.readTime}</span>
                    </div>
                    <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0B1730]">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="hover:text-[#2563EB] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1730] hover:text-[#2563EB]"
                    >
                      Read Article
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
