import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import { BRAND_CONFIG } from '../config/brand';

const NAV_ITEMS = [
  { label: 'Work', to: '/portfolio' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const isDarkHeroRoute = location.pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      {/* Minimal Announcement Bar */}
      <div className="bg-[#0B1730] text-slate-300 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-[11px] font-medium tracking-wide sm:px-8 lg:px-10 sm:text-xs">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
            <span>Digital experiences for ambitious businesses.</span>
          </span>
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1 font-semibold text-white hover:text-[#F59E0B] transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Sticky Context-Aware Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isDarkHeroRoute
            ? 'bg-[#0B1730]/95 text-white border-b border-white/10 backdrop-blur-md'
            : scrolled
              ? 'bg-white/95 text-[#0B1730] border-b border-slate-200/80 shadow-sm backdrop-blur-md'
              : 'bg-white text-[#0B1730] border-b border-slate-100'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
          <Link to="/" className="shrink-0 rounded-lg" aria-label="SK Digital Technologies Home">
            <BrandLogo dark={isDarkHeroRoute} />
          </Link>

          {/* Minimal Instrument-Style Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            <nav className="flex items-center gap-7" aria-label="Primary">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative py-1 text-sm font-medium tracking-tight transition-colors ${
                      isDarkHeroRoute
                        ? isActive
                          ? 'text-white'
                          : 'text-slate-300 hover:text-white'
                        : isActive
                          ? 'text-[#2563EB]'
                          : 'text-[#172033] hover:text-[#2563EB]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${
                            isDarkHeroRoute ? 'bg-[#F59E0B]' : 'bg-[#2563EB]'
                          }`}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <Link
              to="/contact"
              className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                isDarkHeroRoute
                  ? 'bg-white text-[#0B1730] hover:bg-[#F59E0B] hover:text-[#0B1730]'
                  : 'bg-[#0B1730] text-white hover:bg-[#2563EB]'
              }`}
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
              isDarkHeroRoute
                ? 'border-white/20 text-white hover:bg-white/10'
                : 'border-slate-200 text-[#0B1730] hover:bg-slate-100'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Full-Screen Animated Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-0 top-[76px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0B1730] px-6 py-8 text-white lg:hidden"
            >
              <div className="flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        `flex items-center justify-between border-b border-white/10 py-4 text-3xl font-extrabold tracking-tight transition-colors ${
                          isActive ? 'text-[#F59E0B]' : 'text-white hover:text-blue-300'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-60" aria-hidden="true" />
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#2563EB] px-6 py-4 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{BRAND_CONFIG.phoneDisplay}</span>
                  <span>{BRAND_CONFIG.tagline}</span>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
