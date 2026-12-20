import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, MapPin, Expand } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { galleryItems } from '../data/toursData';

const categories = ['All', 'Domestic', 'International', 'Coastal', 'Mountains', 'Heritage', 'Nature', 'Cityscape'];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filteredItems = galleryItems.filter((item) => {
    if (activeFilter === 'All') return true;
    return item.scope === activeFilter || item.category === activeFilter;
  });

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx(
          (prev) => (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, filteredItems.length]);

  return (
    <div>
      <PageBanner
        eyebrow="Visual Journeys"
        title="Destination Photography Gallery"
        subtitle="Explore moments from our favorite domestic and international escapes. Click any image to open the full-screen gallery viewer."
        image="/images/thailand.jpg"
        breadcrumb="Gallery"
      />

      <section className="py-12 sm:py-16 bg-[#FAF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveFilter(cat);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-turquoise-500 hover:text-turquoise-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative h-72 rounded-2xl overflow-hidden bg-slate-200 text-left shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-navy-900 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                  <Expand className="w-4 h-4" />
                </span>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-turquoise-500/90 text-navy-950 text-[11px] font-bold mb-1.5">
                    {item.scope} • {item.category}
                  </span>
                  <h3 className="font-bold text-lg leading-snug">{item.title}</h3>
                  <p className="inline-flex items-center gap-1 text-xs text-slate-200 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-turquoise-400" />
                    {item.location}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/custom-trip"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-navy-900 hover:bg-turquoise-600 text-white font-semibold text-sm transition-colors"
            >
              Inspired by a Destination? Plan Your Trip
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && filteredItems[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + filteredItems.length) % filteredItems.length
              );
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={filteredItems[lightboxIdx].image}
              alt={filteredItems[lightboxIdx].title}
              className="w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
            />
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white px-2">
              <div>
                <h3 className="text-xl font-bold">
                  {filteredItems[lightboxIdx].title}
                </h3>
                <p className="text-sm text-turquoise-400">
                  {filteredItems[lightboxIdx].location}
                </p>
              </div>
              <span className="text-xs text-slate-400">
                {lightboxIdx + 1} / {filteredItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % filteredItems.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
