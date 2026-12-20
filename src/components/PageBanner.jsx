import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageBanner({
  eyebrow,
  title,
  subtitle,
  image,
  breadcrumb,
}) {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 overflow-hidden bg-navy-950">
      {image && (
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-950/75" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-turquoise-500/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-4"
          >
            <Link to="/" className="hover:text-turquoise-400 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-turquoise-400 font-medium">{breadcrumb}</span>
          </nav>
        )}

        {eyebrow && (
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-turquoise-500/15 border border-turquoise-400/30 text-turquoise-400 text-xs font-semibold uppercase tracking-widest mb-4">
            {eyebrow}
          </span>
        )}

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-3xl leading-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
