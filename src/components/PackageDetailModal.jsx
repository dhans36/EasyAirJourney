import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Clock,
  MapPin,
  Calendar,
  CheckCircle2,
  Star,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { formatINR } from '../utils/formatters';

export default function PackageDetailModal({ pkg, onClose }) {
  useEffect(() => {
    if (!pkg) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [pkg, onClose]);

  if (!pkg) return null;

  const whatsappMsg = `Hello! I'm interested in the "${pkg.title}" (${pkg.duration}, indicative ${formatINR(pkg.price)}/person). Please share availability and a customized quote.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-sm animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="package-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image */}
        <div className="relative h-60 sm:h-72 bg-navy-900">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close package details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-navy-900 flex items-center justify-center shadow-md cursor-pointer transition-transform hover:scale-105"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full bg-turquoise-500 text-navy-950 text-xs font-bold">
                {pkg.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-medium">
                {pkg.theme}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                {pkg.rating} ({pkg.reviews} reviews)
              </span>
            </div>
            <h2
              id="package-modal-title"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight"
            >
              {pkg.title}
            </h2>
          </div>
        </div>

        {/* Details Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Quick Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-turquoise-600 shrink-0" />
              <div>
                <span className="block text-[11px] uppercase text-slate-400 font-semibold">
                  Route
                </span>
                <span className="text-sm font-semibold text-navy-900">
                  {pkg.destination}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-turquoise-600 shrink-0" />
              <div>
                <span className="block text-[11px] uppercase text-slate-400 font-semibold">
                  Duration
                </span>
                <span className="text-sm font-semibold text-navy-900">
                  {pkg.duration}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Calendar className="w-5 h-5 text-turquoise-600 shrink-0" />
              <div>
                <span className="block text-[11px] uppercase text-slate-400 font-semibold">
                  Best Time
                </span>
                <span className="text-sm font-semibold text-navy-900">
                  {pkg.bestSeason}
                </span>
              </div>
            </div>
          </div>

          {/* Highlights & Inclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-base font-bold text-navy-900 mb-3">
                Tour Highlights
              </h3>
              <ul className="space-y-2.5">
                {pkg.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-turquoise-500 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-base font-bold text-navy-900 mb-3">
                What&apos;s Included
              </h3>
              <ul className="space-y-2.5">
                {pkg.inclusions.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-navy-700 shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Day-by-Day Outline */}
          <div>
            <h3 className="text-base font-bold text-navy-900 mb-3">
              Sample Day-by-Day Itinerary
            </h3>
            <div className="space-y-2">
              {pkg.itinerary.map((day, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2.5 rounded-xl bg-turquoise-50/50 border border-turquoise-100/80 text-sm text-slate-700"
                >
                  {day}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Enquiry Bar (No fake payment/booking) */}
          <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="block text-xs text-slate-500">
                Indicative Package Rate (Customizable)
              </span>
              <span className="text-2xl font-extrabold text-navy-900">
                {formatINR(pkg.price)}
              </span>
              <span className="text-sm text-slate-500"> / per person</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/custom-trip?destination=${encodeURIComponent(pkg.title)}`}
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white text-sm font-semibold transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Customize This Trip
              </Link>
              <a
                href={buildWhatsAppUrl(whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
