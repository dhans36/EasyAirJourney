import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass, Phone, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Tour Packages', to: '/packages' },
  { label: 'Domestic', to: '/domestic' },
  { label: 'International', to: '/international' },
  { label: 'Custom Trip', to: '/custom-trip' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-[#FAF5E9]/95 backdrop-blur-md shadow-sm border-b border-[#E5DEC9]'
          : 'bg-[#004220]/45 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* Brand */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group shrink-0 min-w-0"
            aria-label="Home"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#009B4D] to-[#FFCC00] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform shrink-0">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight min-w-0">
              <span
                className={`block font-bold text-sm sm:text-base tracking-tight whitespace-nowrap truncate transition-colors ${
                  solidHeader ? 'text-navy-900' : 'text-white'
                }`}
              >
                {siteConfig.agencyName}
              </span>
              <span
                className={`block text-[10px] sm:text-[11px] font-medium tracking-wider uppercase whitespace-nowrap ${
                  solidHeader ? 'text-turquoise-600' : 'text-turquoise-400'
                }`}
              >
                Travel &amp; Holidays
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-2.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? solidHeader
                        ? 'bg-navy-900 text-white shadow-xs'
                        : 'bg-turquoise-500 text-navy-950 font-semibold'
                      : solidHeader
                        ? 'text-slate-700 hover:text-navy-900 hover:bg-slate-100'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={siteConfig.contact.phoneHref}
              className={`hidden 2xl:inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                solidHeader
                  ? 'text-navy-900 hover:text-turquoise-600'
                  : 'text-white/90 hover:text-turquoise-400'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-turquoise-500 shrink-0" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <Link
              to="/custom-trip"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFCC00] hover:bg-[#FFD83B] text-[#004220] text-sm font-bold whitespace-nowrap shadow-sm hover:shadow-md transition-all"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              Plan My Trip
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`xl:hidden p-2.5 rounded-xl transition-colors ${
              solidHeader
                ? 'text-navy-900 hover:bg-slate-100'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 shadow-xl animate-fade-up">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-700 hover:bg-turquoise-50 hover:text-navy-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 text-navy-900 text-sm font-semibold hover:bg-slate-50"
              >
                <Phone className="w-4 h-4 text-turquoise-600" />
                {siteConfig.contact.phoneDisplay}
              </a>
              <Link
                to="/custom-trip"
                onClick={() => setMobileOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FFCC00] text-[#004220] text-sm font-bold hover:bg-[#FFD83B]"
              >
                <Sparkles className="w-4 h-4" />
                Custom Trip Planner
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
