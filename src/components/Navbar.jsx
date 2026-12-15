import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SERVICES } from '../data/services';
import ServiceIcon from './ServiceIcon';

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
    `px-2.5 py-2 text-sm font-medium rounded-md transition-colors ${
      isActive ? 'text-[#2563EB]' : 'text-[#172033] hover:text-[#2563EB]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${
        scrolled ? 'border-b border-slate-200 shadow-sm' : 'border-b border-slate-100'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0 rounded-lg" aria-label="SK Digital Technologies Home">
          <BrandLogo />
        </Link>

        {/* Enterprise Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>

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
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-sm font-medium transition-colors ${
                location.pathname.startsWith('/services')
                  ? 'text-[#2563EB]'
                  : 'text-[#172033] hover:text-[#2563EB]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div
                id="desktop-services-menu"
                className="absolute left-1/2 top-full z-50 w-[540px] -translate-x-1/2 pt-2"
              >
                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl ring-1 ring-slate-900/5">
                  <div className="mb-2.5 flex items-center justify-between border-b border-slate-100 pb-2 px-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Digital Services
                    </span>
                    <Link
                      to="/services"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      All Services <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        className="group flex items-start gap-2.5 rounded-lg p-2 transition-colors hover:bg-[#F5F7FB]"
                      >
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                          <ServiceIcon name={service.iconName} className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm font-semibold text-[#0B1730] group-hover:text-[#2563EB]">
                          {service.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="/#technologies"
            onClick={handleTechnologiesClick}
            className="px-2.5 py-2 text-sm font-medium text-[#172033] rounded-md transition-colors hover:text-[#2563EB]"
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

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B1730] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
          >
            Let&apos;s Talk
          </Link>
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
          >
            Get a Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0B1730] hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <div>
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-services-submenu"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between rounded-md px-2.5 py-2 text-sm font-medium text-[#172033] hover:bg-slate-50"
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
                  className="ml-3 mt-1 flex flex-col gap-1 border-l-2 border-slate-200 pl-3"
                >
                  <Link
                    to="/services"
                    className="rounded-md px-2.5 py-1.5 text-sm font-semibold text-[#2563EB]"
                  >
                    All Services
                  </Link>
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="rounded-md px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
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
              className="rounded-md px-2.5 py-2 text-sm font-medium text-[#172033] hover:text-[#2563EB]"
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

            <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
              <Link
                to="/contact"
                className="flex items-center justify-center rounded-lg border border-slate-300 py-2.5 text-sm font-semibold text-[#0B1730]"
              >
                Let&apos;s Talk
              </Link>
              <Link
                to="/contact"
                className="flex items-center justify-center rounded-lg bg-[#2563EB] py-2.5 text-sm font-semibold text-white"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
