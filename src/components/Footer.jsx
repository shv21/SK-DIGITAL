import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import SocialLinks from './SocialLinks';
import { BRAND_CONFIG } from '../config/brand';

const FOOTER_SERVICES = [
  { title: 'Website Development', slug: 'website-development' },
  { title: 'App Development', slug: 'app-development' },
  { title: 'Digital Marketing', slug: 'digital-marketing' },
  { title: 'SEO & GEO', slug: 'seo-services' },
  { title: 'Google Ads', slug: 'google-ads' },
  { title: 'Meta Ads', slug: 'meta-ads' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#090C14] text-slate-400">
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2563EB]/60 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo dark />
            </Link>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
              {BRAND_CONFIG.tagline}
            </p>
            <div className="space-y-2 pt-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                Follow Us
              </p>
              <SocialLinks tone="dark" variant="icons" />
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Navigate</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <a
                  href={BRAND_CONFIG.liveProjectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-white transition-colors"
                >
                  Jeevanshaili Ayurveda
                  <ArrowUpRight className="h-3 w-3 text-[#F59E0B]" aria-hidden="true" />
                </a>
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
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Services</h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#F59E0B] hover:text-white transition-colors"
                >
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Contact</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="text-white font-medium hover:text-[#F59E0B] transition-colors"
                >
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONFIG.emailHref}
                  className="font-medium text-slate-200 transition-colors hover:text-[#F59E0B] break-all"
                >
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li>{BRAND_CONFIG.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.legalBusinessName}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
