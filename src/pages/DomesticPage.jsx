import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mountain, Palmtree, Landmark, Compass, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import PackageCard from '../components/PackageCard';
import PackageDetailModal from '../components/PackageDetailModal';
import { tourPackages } from '../data/toursData';

const domesticHighlights = [
  {
    icon: Mountain,
    title: 'Himalayan Retreats',
    text: 'Kashmir houseboats, Gulmarg snow meadows & high-altitude Ladakh expeditions.',
  },
  {
    icon: Palmtree,
    title: 'Backwaters & Beaches',
    text: 'Alleppey private houseboats, Munnar tea hills & tranquil South Goa coves.',
  },
  {
    icon: Landmark,
    title: 'Royal Heritage',
    text: 'Lake palaces of Udaipur, Jodhpur forts & vibrant Pink City architecture.',
  },
  {
    icon: Compass,
    title: 'Private Chauffeur Tours',
    text: 'Clean AC vehicles, trusted drivers & handpicked boutique stays.',
  },
];

export default function DomesticPage() {
  const [selectedPkg, setSelectedPkg] = useState(null);
  const domesticPackages = tourPackages.filter(
    (pkg) => pkg.category === 'Domestic'
  );

  return (
    <div>
      <PageBanner
        eyebrow="Discover India"
        title="Domestic Tour Packages"
        subtitle="From mist-wrapped tea plantations and Himalayan passes to royal lake palaces and coastal retreats across India."
        image="/images/kashmir.jpg"
        breadcrumb="Domestic Tours"
      />

      {/* Highlights strip */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {domesticHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 text-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Domestic Packages */}
      <section className="py-14 sm:py-20 bg-[#FAF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              align="left"
              eyebrow="India Collections"
              title="Curated Domestic Getaways"
              subtitle="All domestic holidays can be customized with flight bookings, family suites, or luxury upgrades."
            />
            <Link
              to="/custom-trip?region=Domestic"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-turquoise-600 text-white text-sm font-semibold transition-colors self-start md:self-auto"
            >
              <Sparkles className="w-4 h-4" />
              Customize Domestic Trip
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {domesticPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onViewDetails={setSelectedPkg}
              />
            ))}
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
