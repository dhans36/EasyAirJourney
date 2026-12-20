import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import PackageCard from '../components/PackageCard';
import PackageDetailModal from '../components/PackageDetailModal';
import { tourPackages } from '../data/toursData';

const themes = ['All', 'Beaches', 'Mountains', 'Nature', 'Heritage', 'Luxury', 'Family', 'Adventure'];

export default function PackagesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  return (
    <PackagesPageInner
      key={searchParams.toString()}
      searchParams={searchParams}
      setSearchParams={setSearchParams}
    />
  );
}

function PackagesPageInner({ searchParams, setSearchParams }) {
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [theme, setTheme] = useState('All');
  const [durationFilter, setDurationFilter] = useState(
    searchParams.get('duration') || 'Any'
  );
  const [sortBy, setSortBy] = useState('featured');
  const [selectedPkg, setSelectedPkg] = useState(null);

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matches = tourPackages.filter((pkg) => {
      const matchQuery =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.country.toLowerCase().includes(q) ||
        pkg.theme.toLowerCase().includes(q);

      const matchCat = category === 'All' || pkg.category === category;
      const matchTheme = theme === 'All' || pkg.theme === theme;

      let matchDuration = true;
      if (durationFilter === 'short') matchDuration = pkg.days <= 5;
      else if (durationFilter === 'medium')
        matchDuration = pkg.days >= 6 && pkg.days <= 7;
      else if (durationFilter === 'long') matchDuration = pkg.days >= 8;

      return matchQuery && matchCat && matchTheme && matchDuration;
    });

    if (sortBy === 'price-low') {
      return [...matches].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-high') {
      return [...matches].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'duration') {
      return [...matches].sort((a, b) => a.days - b.days);
    }
    return [...matches].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [query, category, theme, durationFilter, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setTheme('All');
    setDurationFilter('Any');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div>
      <PageBanner
        eyebrow="Curated Holiday Catalog"
        title="Explore All Tour Packages"
        subtitle="Browse realistic sample domestic and international itineraries. Click View Details on any tour for inclusions, day-by-day highlights, and personalized quote enquiries."
        image="/images/bali.jpg"
        breadcrumb="Tour Packages"
      />

      <section className="py-12 sm:py-16 bg-[#FAF5E9] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Panel */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs mb-8 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Search */}
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search destination, country, or theme..."
                  aria-label="Search packages"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-navy-900 focus:outline-none focus:border-turquoise-500 focus:bg-white"
                />
              </div>

              {/* Region */}
              <div className="md:col-span-2">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  aria-label="Filter by region"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-navy-900 focus:outline-none focus:border-turquoise-500"
                >
                  <option value="All">All Regions</option>
                  <option value="Domestic">Domestic</option>
                  <option value="International">International</option>
                </select>
              </div>

              {/* Duration */}
              <div className="md:col-span-3">
                <select
                  value={durationFilter}
                  onChange={(e) => setDurationFilter(e.target.value)}
                  aria-label="Filter by duration"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-navy-900 focus:outline-none focus:border-turquoise-500"
                >
                  <option value="Any">Any Duration</option>
                  <option value="short">Short (4 – 5 Days)</option>
                  <option value="medium">Standard (6 – 7 Days)</option>
                  <option value="long">Extended (8+ Days)</option>
                </select>
              </div>

              {/* Sort */}
              <div className="md:col-span-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort packages"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-navy-900 focus:outline-none focus:border-turquoise-500"
                >
                  <option value="featured">Featured First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="duration">Shortest First</option>
                </select>
              </div>
            </div>

            {/* Theme Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 mr-1">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-turquoise-600" />
                  Theme:
                </span>
                {themes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTheme(t)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      theme === t
                        ? 'bg-navy-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-turquoise-50 hover:text-turquoise-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-turquoise-600 hover:text-navy-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            </div>
          </div>

          {/* Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-slate-600">
              Showing{' '}
              <span className="font-bold text-navy-900">
                {filteredPackages.length}
              </span>{' '}
              curated package{filteredPackages.length === 1 ? '' : 's'}
            </p>
            <Link
              to="/custom-trip"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-turquoise-600 hover:text-navy-900"
            >
              <Sparkles className="w-4 h-4" />
              Need a custom itinerary?
            </Link>
          </div>

          {/* Grid */}
          {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onViewDetails={setSelectedPkg}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
              <h3 className="text-xl font-bold text-navy-900">
                No matching packages found
              </h3>
              <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                Try clearing your filters or build a custom trip tailored to
                your exact destination and budget.
              </p>
              <div className="mt-6 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-navy-900 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Clear Filters
                </button>
                <Link
                  to="/custom-trip"
                  className="px-5 py-2.5 rounded-xl bg-[#FFCC00] text-[#004220] text-sm font-bold hover:bg-[#FFD83B]"
                >
                  Request Custom Trip
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <PackageDetailModal
        pkg={selectedPkg}
        onClose={() => setSelectedPkg(null)}
      />
    </div>
  );
}
