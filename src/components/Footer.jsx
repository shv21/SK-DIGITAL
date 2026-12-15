import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND_CONFIG } from '../config/brand';
import { SERVICES } from '../data/services';

export default function Footer() {
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#0B1730] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        {/* Top Editorial Row */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-12 lg:flex-row lg:items-end">
          <div className="space-y-4">
            <Link to="/" className="inline-block rounded-lg">
              <BrandLogo dark />
            </Link>
            <p className="font-[var(--font-heading)] text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {BRAND_CONFIG.tagline}
            </p>
          </div>

          <Link
            to="/contact"
            className="group inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1730] transition-colors hover:bg-[#F59E0B]"
          >
            Start a Project
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Columns */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Services
            </h2>
            <ul className="grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
              {featuredServices.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-400">
              Contact &amp; Location
            </h2>
            <div className="space-y-2.5 text-sm">
              <p>
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="text-white font-semibold hover:text-[#F59E0B] transition-colors"
                >
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-blue-300 hover:text-white transition-colors"
                >
                  Chat on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </p>
              <p className="text-slate-400">
                {BRAND_CONFIG.location} — Serving {BRAND_CONFIG.serviceArea}
              </p>

              {BRAND_CONFIG.socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-4 pt-2">
                  {BRAND_CONFIG.socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-white"
                    >
                      {social.name}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.legalBusinessName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link
              to="/refund-and-cancellation-policy"
              className="hover:text-white transition-colors"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
