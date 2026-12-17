import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SERVICES } from '../data/services';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleTechnologiesClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/#technologies');
      setTimeout(() => {
        document.getElementById('technologies')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('technologies')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-[#F59E0B]' : 'text-slate-300 hover:text-white'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[#090C14] text-white transition-shadow duration-200 ${
        scrolled ? 'border-b border-white/10 shadow-lg' : 'border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0 rounded-lg" aria-label="SK Digital Technologies Home">
          <BrandLogo dark />
        </Link>

        {/* Compact Dark Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          <nav className="flex items-center gap-6" aria-label="Primary">
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="desktop-services-menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 text-sm font-medium transition-colors ${
                  location.pathname.startsWith('/services')
                    ? 'text-[#F59E0B]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen && (
                <div
                  id="desktop-services-menu"
                  className="absolute left-0 top-full z-50 w-72 pt-3"
                >
                  <div className="max-h-[70vh] overflow-y-auto rounded-lg border border-white/10 bg-[#0B1730] p-2 shadow-2xl">
                    <Link
                      to="/services"
                      className="flex items-center justify-between rounded-md px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#F59E0B] hover:bg-white/5"
                    >
                      <span>All Services</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <div className="my-1 h-px bg-white/10" />
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="block rounded-md px-3 py-2 text-sm text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <a
              href="/#technologies"
              onClick={handleTechnologiesClick}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              Technologies
            </a>

            <NavLink to="/portfolio" className={navLinkClass}>
              Our Work
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-md bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white hover:bg-white/10 lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-white/10 bg-[#090C14] px-4 pb-6 pt-4 lg:hidden"
        >
          <div className="flex flex-col gap-2">
            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-submenu"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-2 text-sm font-medium text-slate-200"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div
                  id="mobile-services-submenu"
                  className="ml-3 mt-1 flex flex-col gap-1 border-l border-white/15 pl-3"
                >
                  <Link to="/services" className="py-1.5 text-sm font-semibold text-[#F59E0B]">
                    All Services
                  </Link>
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="py-1.5 text-sm text-slate-300 hover:text-white"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/#technologies"
              onClick={handleTechnologiesClick}
              className="py-2 text-sm font-medium text-slate-300 hover:text-white"
            >
              Technologies
            </a>
            <NavLink to="/portfolio" className="py-2 text-sm font-medium text-slate-300">
              Our Work
            </NavLink>
            <NavLink to="/about" className="py-2 text-sm font-medium text-slate-300">
              About
            </NavLink>
            <NavLink to="/contact" className="py-2 text-sm font-medium text-slate-300">
              Contact
            </NavLink>

            <div className="mt-3 border-t border-white/10 pt-3">
              <Link
                to="/contact"
                className="flex w-full items-center justify-center rounded-md bg-[#2563EB] py-2.5 text-sm font-semibold text-white"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
