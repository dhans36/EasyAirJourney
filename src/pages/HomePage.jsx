import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  MapPin,
  Calendar,
  Compass,
  ShieldCheck,
  Headphones,
  BadgePercent,
  Sparkles,
  Globe2,
  Plane,
  Star,
  Quote,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  tourPackages,
  popularDestinations,
  testimonials,
} from '../data/toursData';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';
import SectionHeading from '../components/SectionHeading';
import PackageCard from '../components/PackageCard';
import PackageDetailModal from '../components/PackageDetailModal';

const whyChooseItems = [
  {
    icon: Sparkles,
    title: 'Personalized Travel Plans',
    desc: 'Every itinerary is crafted around your pace, hotel tier, and interests—never a rigid one-size-fits-all schedule.',
  },
  {
    icon: Compass,
    title: 'Experienced Travel Experts',
    desc: `${siteConfig.yearsExperience} years of hands-on planning across leisure holidays, corporate retreats, and group travel.`,
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Travel Partners',
    desc: 'Vetted boutique resorts, licensed local guides, and reliable private chauffeurs across every destination.',
  },
  {
    icon: BadgePercent,
    title: 'Best Value Guarantee',
    desc: 'Negotiated airline & hotel rates with crystal-clear itemized quotes and zero hidden surcharges.',
  },
  {
    icon: Plane,
    title: 'Flights, Hotels & Visas',
    desc: 'Single-window assistance covering air tickets, stays, airport transfers, and tourist or business visas.',
  },
  {
    icon: Headphones,
    title: '24/7 Travel Support',
    desc: 'Dedicated round-the-clock human assistance for flight changes, delays, or on-trip emergencies.',
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('All');
  const [searchDuration, setSearchDuration] = useState('Any');
  const [selectedPkg, setSelectedPkg] = useState(null);

  const featuredPackages = tourPackages.filter((pkg) => pkg.featured);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (searchCategory !== 'All') params.set('category', searchCategory);
    if (searchDuration !== 'Any') params.set('duration', searchDuration);
    navigate(`/packages${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div>
      {/* 1. Full-Width Travel Hero Section */}
      <section className="relative min-h-[88vh] flex items-center pt-24 pb-16 overflow-hidden bg-navy-950">
        <img
          src="/images/hero-maldives.jpg"
          alt="Luxury turquoise overwater villas at sunset"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/75 via-navy-900/60 to-navy-950/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/80 via-navy-950/40 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-turquoise-400 text-xs sm:text-sm font-semibold tracking-wide mb-5">
              <Globe2 className="w-4 h-4" />
              Curated Domestic &amp; International Journeys
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12]">
              Discover Extraordinary{' '}
              <span className="text-[#FFCC00]">
                Destinations
              </span>{' '}
              Without the Hassle
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              From serene Himalayan valleys and Kerala backwaters to turquoise
              Maldives lagoons and Swiss Alps rail tours—{siteConfig.agencyName}{' '}
              plans every flight, stay, visa, and transfer with care.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFCC00] hover:bg-[#FFD83B] text-[#004220] font-bold text-sm sm:text-base shadow-lg shadow-[#FFCC00]/25 transition-all"
              >
                Explore Tour Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/custom-trip"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm sm:text-base transition-all"
              >
                <Sparkles className="w-4 h-4 text-turquoise-400" />
                Plan Custom Trip
              </Link>
            </div>
          </div>

          {/* 2. Destination Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            aria-label="Search destinations"
            className="mt-10 lg:mt-12 bg-white/95 backdrop-blur-xl rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/40 max-w-5xl w-full animate-fade-up-delay-2"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
              <div className="lg:col-span-4 min-w-0 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 focus-within:border-turquoise-500 focus-within:bg-white transition-colors">
                <MapPin className="w-5 h-5 text-turquoise-600 shrink-0" />
                <div className="w-full min-w-0">
                  <label
                    htmlFor="hero-search-destination"
                    className="block text-[10px] font-bold uppercase tracking-wider text-slate-400"
                  >
                    Destination or Theme
                  </label>
                  <input
                    id="hero-search-destination"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Kashmir, Bali, Maldives..."
                    className="w-full min-w-0 bg-transparent text-sm font-medium text-navy-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="lg:col-span-3 min-w-0 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 focus-within:border-turquoise-500 focus-within:bg-white transition-colors">
                <Compass className="w-5 h-5 text-turquoise-600 shrink-0" />
                <div className="w-full min-w-0">
                  <label
                    htmlFor="hero-search-category"
                    className="block text-[10px] font-bold uppercase tracking-wider text-slate-400"
                  >
                    Tour Region
                  </label>
                  <select
                    id="hero-search-category"
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-sm font-medium text-navy-900 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All Regions</option>
                    <option value="Domestic">Domestic (India)</option>
                    <option value="International">International</option>
                  </select>
                </div>
              </div>

              <div className="lg:col-span-3 min-w-0 flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200/80 focus-within:border-turquoise-500 focus-within:bg-white transition-colors">
                <Calendar className="w-5 h-5 text-turquoise-600 shrink-0" />
                <div className="w-full min-w-0">
                  <label
                    htmlFor="hero-search-duration"
                    className="block text-[10px] font-bold uppercase tracking-wider text-slate-400"
                  >
                    Duration
                  </label>
                  <select
                    id="hero-search-duration"
                    value={searchDuration}
                    onChange={(e) => setSearchDuration(e.target.value)}
                    className="w-full min-w-0 bg-transparent text-sm font-medium text-navy-900 focus:outline-none cursor-pointer"
                  >
                    <option value="Any">Any Length</option>
                    <option value="short">4 – 5 Days</option>
                    <option value="medium">6 – 7 Days</option>
                    <option value="long">8+ Days</option>
                  </select>
                </div>
              </div>

              <div className="lg:col-span-2 min-w-0">
                <button
                  type="submit"
                  className="w-full h-full min-h-[52px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-navy-900 hover:bg-turquoise-600 text-white font-semibold text-sm whitespace-nowrap shadow-md transition-colors cursor-pointer"
                >
                  <Search className="w-4 h-4 shrink-0" />
                  Search Tours
                </button>
              </div>
            </div>
          </form>

          {/* Trust Stats Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-200">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-turquoise-400" />
              {siteConfig.yearsExperience} Years Industry Experience
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-turquoise-400" />
              End-to-End Flight, Hotel &amp; Visa Desk
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-turquoise-400" />
              24/7 On-Trip Concierge
            </span>
          </div>
        </div>
      </section>

      {/* 3. Featured Tour Packages */}
      <section className="py-16 sm:py-22 bg-[#FAF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              align="left"
              eyebrow="Handpicked Escapes"
              title="Featured Tour Packages"
              subtitle="Our most-loved domestic and international itineraries, thoughtfully paced with curated stays and private transfers."
            />
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-navy-900/15 text-navy-900 hover:bg-navy-900 hover:text-white text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              View All Packages
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onViewDetails={setSelectedPkg}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Popular Destinations */}
      <section className="py-16 sm:py-22 bg-white border-y border-[#E8DFCC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Top Destinations"
            title="Popular Places to Explore"
            subtitle="Choose from scenic mountain valleys, sun-kissed beaches, heritage palaces, and alpine rail routes."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularDestinations.map((dest) => (
              <Link
                key={dest.name}
                to={`/packages?q=${encodeURIComponent(dest.name)}`}
                className="group relative h-72 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={dest.image}
                  alt={dest.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/90 text-navy-900 text-xs font-bold">
                    {dest.tag}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-navy-950/70 backdrop-blur-md text-turquoise-400 text-xs font-semibold">
                    From {dest.startingPrice}
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-xs uppercase tracking-wider text-turquoise-400 font-semibold">
                    {dest.country}
                  </span>
                  <h3 className="text-2xl font-bold mt-0.5 flex items-center justify-between">
                    {dest.name}
                    <ArrowRight className="w-5 h-5 text-turquoise-400 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 mt-1 line-clamp-1">
                    {dest.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <section className="py-16 sm:py-22 bg-[#FAF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Agency Difference"
            title="Why Travelers & Corporates Choose Us"
            subtitle="Reliable travel planning backed by vetted partners, corporate airfare expertise, and responsive 24/7 care."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 hover:border-turquoise-500/50 hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-turquoise-50 group-hover:bg-navy-900 text-turquoise-600 group-hover:text-turquoise-400 flex items-center justify-center mb-5 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="py-16 sm:py-22 bg-navy-950 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-turquoise-500/10 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            eyebrow="Traveler Stories"
            title="Loved by Families, Couples & Corporate Teams"
            subtitle="Sample traveler experiences reflecting our focus on seamless coordination and comfort."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-navy-800/90 border border-white/10 flex flex-col justify-between hover:border-turquoise-400/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 text-amber-400 fill-amber-400"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-turquoise-400/60" />
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <p className="font-bold text-white text-sm">{item.name}</p>
                  <p className="text-xs text-turquoise-400 mt-0.5">{item.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Bottom Enquiry CTA Banner */}
      <section className="py-16 sm:py-20 bg-[#FAF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#004220] via-[#007A3D] to-[#009B4D] p-8 sm:p-12 lg:p-14 text-white shadow-xl">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-turquoise-300 text-xs font-semibold uppercase tracking-wider mb-3">
                Tailor-Made Itineraries
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Ready to Design Your Next Journey?
              </h2>
              <p className="mt-3 text-slate-200 text-base sm:text-lg">
                Tell us your travel dates, preferred destinations, and comfort
                tier—our travel specialists will prepare a personalized quote
                within 24 hours.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <Link
                  to="/custom-trip"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-navy-900 hover:bg-turquoise-50 font-bold text-sm transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-turquoise-600" />
                  Launch Trip Planner
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PackageDetailModal
        pkg={selectedPkg}
        onClose={() => setSelectedPkg(null)}
      />
    </div>
  );
}
