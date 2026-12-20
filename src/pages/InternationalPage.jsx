import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe2, FileCheck2, PlaneTakeoff, ShieldCheck, Sparkles } from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import PackageCard from '../components/PackageCard';
import PackageDetailModal from '../components/PackageDetailModal';
import { tourPackages } from '../data/toursData';

const internationalPerks = [
  {
    icon: FileCheck2,
    title: 'Visa Guidance & Filing',
    text: 'Schengen, UAE, Singapore, Thailand & multi-country documentation support.',
  },
  {
    icon: PlaneTakeoff,
    title: 'Optimal Flight Connections',
    text: 'Curated flight timings with seamless airport pickup & private transfers.',
  },
  {
    icon: Globe2,
    title: 'Island, Europe & Asia',
    text: 'Maldives lagoons, Swiss rail passes, Bali villas, Dubai & Greece escapes.',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Overseas Support',
    text: 'Live travel desk assistance across time zones during your entire trip.',
  },
];

export default function InternationalPage() {
  const [selectedPkg, setSelectedPkg] = useState(null);
  const internationalPackages = tourPackages.filter(
    (pkg) => pkg.category === 'International'
  );

  return (
    <div>
      <PageBanner
        eyebrow="Global Escapes"
        title="International Tour Packages"
        subtitle="Seamless overseas holidays across Southeast Asia, the Indian Ocean, the Middle East, and Europe—complete with visa assistance and curated stays."
        image="/images/dubai.jpg"
        breadcrumb="International Tours"
      />

      {/* Highlights strip */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {internationalPerks.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-navy-900 text-turquoise-400 flex items-center justify-center shrink-0">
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

      {/* International Packages */}
      <section className="py-14 sm:py-20 bg-[#FAF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <SectionHeading
              align="left"
              eyebrow="Worldwide Holidays"
              title="Signature International Itineraries"
              subtitle="Indicative per-person rates exclude dynamic international airfare unless specified—request a tailored quote for your exact travel dates."
            />
            <Link
              to="/custom-trip?region=International"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFCC00] hover:bg-[#FFD83B] text-[#004220] text-sm font-bold transition-colors self-start md:self-auto"
            >
              <Sparkles className="w-4 h-4" />
              Customize Global Trip
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {internationalPackages.map((pkg) => (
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
