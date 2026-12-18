import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import ServiceHeroBackdrop from '../components/ServiceHeroBackdrop';
import NotFoundPage from './NotFoundPage';
import { getInsightBySlug } from '../data/insights';
import { BRAND_CONFIG } from '../config/brand';

export default function InsightDetailPage() {
  const { slug } = useParams();
  const article = getInsightBySlug(slug);

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SEO
        title={article.title}
        description={article.excerpt}
        path={`/insights/${article.slug}`}
        type="article"
      />

      <article>
        <header className="page-hero bg-[#0B1730] py-16 text-white sm:py-24">
          <ServiceHeroBackdrop slug="page:insights" />
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-300 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All Insights
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold">
              <span className="rounded-full bg-[#2563EB] px-3 py-1 text-white">
                {article.category}
              </span>
              <span className="text-slate-300">{article.readTime}</span>
              <span className="text-slate-400">• {BRAND_CONFIG.brandName} Editorial</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {article.excerpt}
            </p>
          </div>
        </header>

        <div className="bg-white py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-extrabold text-[#0B1730]">{section.heading}</h2>
                <p className="text-base leading-relaxed text-slate-700 sm:text-lg">
                  {section.body}
                </p>
              </section>
            ))}

            <div className="mt-12 rounded-3xl bg-[#F5F7FB] p-7 border border-slate-200 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0B1730]">
                  Want to apply these ideas to your business?
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Start a conversation about your website or digital marketing goals.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
