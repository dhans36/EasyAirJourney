import { Link } from 'react-router-dom';
import {
  Compass,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#009B4D] to-[#FFCC00] flex items-center justify-center border border-white/15">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block font-bold text-lg text-white">
                  {siteConfig.agencyName}
                </span>
                <span className="block text-[11px] uppercase tracking-wider text-turquoise-400 font-semibold">
                  Domestic &amp; Global Journeys
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              {siteConfig.tagline}. Crafting bespoke leisure holidays, corporate
              travel programs, visa guidance, and seamless itineraries since{' '}
              {siteConfig.establishedYear}.
            </p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFCC00] hover:bg-[#FFD83B] text-[#004220] text-sm font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">
              Explore Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Tour Packages', to: '/packages' },
                { label: 'Domestic Tours', to: '/domestic' },
                { label: 'International Tours', to: '/international' },
                { label: 'Custom Trip Planner', to: '/custom-trip' },
                { label: 'Photo Gallery', to: '/gallery' },
                { label: 'Contact Us', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-turquoise-400 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">
              Travel Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Domestic &amp; International Holidays</li>
              <li>Corporate Flight &amp; Hotel Desk</li>
              <li>Tourist &amp; Business Visa Assistance</li>
              <li>Custom Honeymoon &amp; Family Plans</li>
              <li>Corporate Retreats &amp; Conferences</li>
              <li>24/7 Emergency Travel Support</li>
            </ul>
            <Link
              to="/custom-trip"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-turquoise-400 hover:text-turquoise-300"
            >
              Build Custom Itinerary
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Editable Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-turquoise-400 shrink-0 mt-1" />
                <span className="text-slate-300 leading-relaxed">
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-turquoise-400 shrink-0" />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="text-slate-300 hover:text-turquoise-400 transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-turquoise-400 shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-slate-300 hover:text-turquoise-400 transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-turquoise-400 shrink-0 mt-1" />
                <span className="text-slate-400 text-xs leading-relaxed">
                  {siteConfig.contact.officeHours}
                  <br />
                  <span className="text-turquoise-400 font-medium">
                    {siteConfig.contact.supportHours}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-navy-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {CURRENT_YEAR} {siteConfig.agencyName}. All rights reserved.
            (Editable placeholders configured in{' '}
            <code className="text-turquoise-400">src/config/siteConfig.js</code>)
          </p>
          <div className="flex items-center gap-5">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-turquoise-400 transition-colors"
            >
              Instagram
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-turquoise-400 transition-colors"
            >
              Facebook
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-turquoise-400 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
