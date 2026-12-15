import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND_CONFIG } from '../config/brand';

const FOOTER_SERVICES = [
  { title: 'Website Development', slug: 'website-development' },
  { title: 'App Development', slug: 'app-development' },
  { title: 'Digital Marketing', slug: 'digital-marketing' },
  { title: 'SEO Services', slug: 'seo-services' },
  { title: 'Google Ads', slug: 'google-ads' },
  { title: 'Meta Ads', slug: 'meta-ads' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1730] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Logo, Description, Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block rounded-lg">
              <BrandLogo dark />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Independent web development, mobile application, and digital marketing solutions
              helping businesses across India build a stronger online presence.
            </p>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
              {BRAND_CONFIG.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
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
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Get In Touch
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
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                <span>
                  {BRAND_CONFIG.location}
                  <span className="block text-xs text-slate-500">
                    Serving {BRAND_CONFIG.serviceArea}
                  </span>
                </span>
              </li>
            </ul>

            {BRAND_CONFIG.socialLinks.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3">
                {BRAND_CONFIG.socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                  >
                    {social.name}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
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
