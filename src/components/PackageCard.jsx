import { Clock, MapPin, Star, CheckCircle2, ArrowRight } from 'lucide-react';
import { formatINR } from '../utils/formatters';

export default function PackageCard({ pkg, onViewDetails }) {
  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img
          src={pkg.image}
          alt={pkg.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />

        {/* Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md ${
              pkg.category === 'Domestic'
                ? 'bg-[#FAF5E9]/95 text-[#009B4D]'
                : 'bg-[#FFCC00]/95 text-[#004220]'
            }`}
          >
            {pkg.category}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-navy-950/75 backdrop-blur-md text-white text-xs font-semibold">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            {pkg.rating}
          </span>
        </div>

        {/* Location overlay */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-1.5 text-white text-xs font-medium">
          <MapPin className="w-3.5 h-3.5 text-turquoise-400 shrink-0" />
          <span className="truncate">{pkg.destination}</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-turquoise-600">
            <Clock className="w-3.5 h-3.5" />
            {pkg.duration}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
            {pkg.theme}
          </span>
        </div>

        <h3 className="text-lg font-bold text-navy-900 leading-snug group-hover:text-turquoise-600 transition-colors">
          {pkg.title}
        </h3>

        {/* Highlights */}
        <ul className="mt-3.5 space-y-2 flex-1">
          {pkg.highlights.slice(0, 3).map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 leading-snug"
            >
              <CheckCircle2 className="w-4 h-4 text-turquoise-500 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Starting From
            </span>
            <span className="text-xl font-extrabold text-navy-900">
              {formatINR(pkg.price)}
            </span>
            <span className="text-xs text-slate-500"> / person</span>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(pkg)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#009B4D] hover:bg-[#FFCC00] hover:text-[#004220] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
