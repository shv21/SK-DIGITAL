import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND_CONFIG } from '../config/brand';
import { SERVICES } from '../data/services';

export default function Footer() {
  const mainServices = SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#0B1730] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block rounded-lg">
              <BrandLogo dark showTagline />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Independent web development, mobile application, and digital marketing solutions
              helping businesses across India build a stronger online presence.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={BRAND_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
            {BRAND_CONFIG.socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-2">
                {BRAND_CONFIG.socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                  >
                    {item.name}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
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

          {/* Main Services */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Main Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {mainServices.map((service) => (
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

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span>{BRAND_CONFIG.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>
                  {BRAND_CONFIG.location}
                  <span className="block text-xs text-slate-500">
                    Serving clients across {BRAND_CONFIG.serviceArea}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800/90 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.legalBusinessName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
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
              Refund &amp; Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
