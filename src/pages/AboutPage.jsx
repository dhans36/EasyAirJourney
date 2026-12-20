import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  ShieldCheck,
  Plane,
  Building2,
  FileCheck2,
  Users,
  Headphones,
  Compass,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import SectionHeading from '../components/SectionHeading';
import { agencyServices } from '../data/toursData';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

const serviceIcons = [
  Plane,
  Building2,
  FileCheck2,
  Users,
  Compass,
  Headphones,
];

export default function AboutPage() {
  return (
    <div>
      <PageBanner
        eyebrow="About Our Agency"
        title="Crafting Smooth, Memorable & Cost-Effective Journeys"
        subtitle={`Since ${siteConfig.establishedYear}, ${siteConfig.agencyName} has been delivering end-to-end leisure holidays and comprehensive corporate travel management.`}
        image="/images/santorini.jpg"
        breadcrumb="About Us"
      />

      {/* Story & Experience */}
      <section className="py-16 sm:py-22 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-turquoise-50 text-turquoise-600 border border-turquoise-100 text-xs font-semibold uppercase tracking-widest">
                Our Story &amp; Quality
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                Dedicated Travel Specialists for Leisure &amp; Business
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Whether organizing an intimate family vacation, a luxury
                island honeymoon, or multi-city corporate travel,{' '}
                {siteConfig.agencyName} manages every detail—from flight
                reservations and curated hotel stays to airport transfers, visa
                documentation, and round-the-clock on-trip assistance.
              </p>
              <p className="text-slate-600 leading-relaxed">
                With {siteConfig.yearsExperience} years in travel and event
                coordination, our trained specialists balance comfort, timing,
                and budget optimization without compromising service quality.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-3">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="block text-2xl font-extrabold text-navy-900">
                    {siteConfig.establishedYear}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Established
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="block text-2xl font-extrabold text-turquoise-600">
                    {siteConfig.yearsExperience}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Years Experience
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 col-span-2 sm:col-span-1">
                  <span className="block text-2xl font-extrabold text-navy-900">
                    24/7
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    Travel Desk
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200">
                <img
                  src="/images/switzerland.jpg"
                  alt="Scenic Swiss Alpine rail travel"
                  className="w-full h-[380px] sm:h-[430px] object-cover"
                />
                <div className="absolute bottom-5 left-5 right-5 p-5 rounded-2xl bg-navy-950/90 backdrop-blur-md text-white border border-white/10">
                  <div className="flex items-start gap-3">
                    <Award className="w-6 h-6 text-turquoise-400 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-base">
                        Quality Without Compromise
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1">
                        Personalized travel plans, trusted partners, and
                        transparent pricing for every itinerary.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Services Grid */}
      <section className="py-16 sm:py-22 bg-[#FAF5E9] border-y border-[#E8DFCC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="End-to-End Travel & Corporate Solutions"
            subtitle="From leisure holidays to corporate flight desks, visa processing, and incentive events."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agencyServices.map((service, idx) => {
              const Icon = serviceIcons[idx % serviceIcons.length];
              return (
                <div
                  key={service.title}
                  className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy-900 text-turquoise-400 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2 pt-3 border-t border-slate-100">
                    {service.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-turquoise-500 shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values & CTA */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-turquoise-50 text-turquoise-600 mb-5">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="text-3xl font-bold text-navy-900">
            Let Us Handle the Logistics While You Enjoy the Journey
          </h2>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto">
            Reach out to discuss your upcoming holiday, group tour, or corporate
            travel requirements with a dedicated advisor.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/custom-trip"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-navy-900 hover:bg-turquoise-600 text-white font-semibold text-sm transition-colors"
            >
              Plan a Custom Trip
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
