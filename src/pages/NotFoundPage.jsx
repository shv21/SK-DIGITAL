import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The requested page could not be found."
        path="/404"
      />
      <section className="bg-[#F5F7FB] py-24 sm:py-32">
        <div className="mx-auto max-w-xl px-4 text-center">
          <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            404 Error
          </span>
          <h1 className="mt-4 text-3xl font-extrabold text-[#0B1730] sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-slate-600">
            The page you are looking for may have moved or does not exist. Let&apos;s get you back
            on track.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1730] hover:bg-slate-50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
