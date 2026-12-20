import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  MessageCircle,
  Send,
  Calendar,
  Users,
  Hotel,
  Wallet,
  MapPin,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';

const interestOptions = [
  'Beaches & Islands',
  'Mountains & Scenic Rail',
  'Heritage & Culture',
  'Honeymoon & Romance',
  'Family Friendly',
  'Adventure & Trekking',
  'Luxury Resorts',
  'Corporate Retreat',
];

const stayTiers = [
  { id: '3-Star Boutique', label: '3★ Boutique', desc: 'Clean, central & value-focused' },
  { id: '4-Star Comfort', label: '4★ Premium', desc: 'Resorts & top-rated city hotels' },
  { id: '5-Star Luxury', label: '5★ Luxury', desc: 'Overwater villas & heritage palaces' },
];

export default function CustomTripPage() {
  const [searchParams] = useSearchParams();
  return <CustomTripPageInner key={searchParams.toString()} searchParams={searchParams} />;
}

function CustomTripPageInner({ searchParams }) {

  const [form, setForm] = useState({
    region: searchParams.get('region') || 'International',
    destination: searchParams.get('destination') || '',
    departureCity: '',
    travelDate: '',
    days: 6,
    adults: 2,
    children: 0,
    stayTier: '4-Star Comfort',
    budget: '₹50,000 – ₹1,00,000 per person',
    interests: ['Mountains & Scenic Rail'],
    needFlights: true,
    needVisa: true,
    fullName: '',
    email: '',
    phone: '',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const toggleInterest = (item) => {
    setForm((prev) => {
      const exists = prev.interests.includes(item);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== item)
          : [...prev.interests, item],
      };
    });
  };

  const buildSummaryText = () => {
    return [
      `Custom Trip Enquiry (${siteConfig.agencyName})`,
      `Region: ${form.region}`,
      `Destination(s): ${form.destination || 'Open to suggestions'}`,
      `Departure City: ${form.departureCity || 'Flexible'}`,
      `Travel Date: ${form.travelDate || 'Flexible'} | Duration: ${form.days} Days`,
      `Travellers: ${form.adults} Adult(s), ${form.children} Child(ren)`,
      `Stay Tier: ${form.stayTier} | Budget: ${form.budget}`,
      `Interests: ${form.interests.join(', ') || 'General Sightseeing'}`,
      `Flights Needed: ${form.needFlights ? 'Yes' : 'No'} | Visa Help: ${form.needVisa ? 'Yes' : 'No'}`,
      `Contact: ${form.fullName} (${form.phone}, ${form.email})`,
      form.notes ? `Notes: ${form.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.email.trim()) {
      setError('Please provide your name, phone number, and email so our advisor can send your itinerary quote.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      <PageBanner
        eyebrow="Bespoke Itinerary Builder"
        title="Custom Trip Planner"
        subtitle="Design your ideal holiday around your preferred dates, hotel tier, and experiences. Receive a tailored proposal—zero obligation and no online payment required."
        image="/images/ladakh.jpg"
        breadcrumb="Custom Trip Planner"
      />

      <section className="py-12 sm:py-16 bg-[#FAF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-8"
            >
              {/* Step 1: Destination */}
              <div>
                <h2 className="text-xl font-bold text-navy-900 flex items-center gap-2 mb-4">
                  <span className="w-7 h-7 rounded-lg bg-navy-900 text-turquoise-400 text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  Destination &amp; Dates
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                  {['Domestic', 'International', 'Open to Suggestions'].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, region: opt })}
                      className={`px-4 py-3 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                        form.region === opt
                          ? 'bg-navy-900 text-white border-navy-900 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-turquoise-500'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Preferred Destination(s)
                    </label>
                    <input
                      type="text"
                      value={form.destination}
                      onChange={(e) => setForm({ ...form, destination: e.target.value })}
                      placeholder="e.g., Kashmir, Bali, Switzerland & Paris"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Departure City
                    </label>
                    <input
                      type="text"
                      value={form.departureCity}
                      onChange={(e) => setForm({ ...form, departureCity: e.target.value })}
                      placeholder="e.g., Chennai, Bengaluru, Mumbai, Delhi"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Tentative Departure Date
                    </label>
                    <input
                      type="date"
                      value={form.travelDate}
                      onChange={(e) => setForm({ ...form, travelDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Trip Duration: <span className="text-turquoise-600">{form.days} Days</span>
                    </label>
                    <input
                      type="range"
                      min={3}
                      max={21}
                      value={form.days}
                      onChange={(e) => setForm({ ...form, days: Number(e.target.value) })}
                      className="w-full accent-turquoise-600 mt-2 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Travellers & Comfort */}
              <div className="pt-6 border-t border-slate-100">
                <h2 className="text-xl font-bold text-navy-900 flex items-center gap-2 mb-4">
                  <span className="w-7 h-7 rounded-lg bg-navy-900 text-turquoise-400 text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  Travellers, Stay &amp; Budget
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Adults (12+ yrs)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={form.adults}
                      onChange={(e) => setForm({ ...form, adults: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Children
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={30}
                      value={form.children}
                      onChange={(e) => setForm({ ...form, children: Number(e.target.value) })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Budget Range
                    </label>
                    <select
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500"
                    >
                      <option>Under ₹30,000 per person</option>
                      <option>₹30,000 – ₹50,000 per person</option>
                      <option>₹50,000 – ₹1,00,000 per person</option>
                      <option>₹1,00,000 – ₹2,00,000 per person</option>
                      <option>Luxury (₹2,00,000+ per person)</option>
                    </select>
                  </div>
                </div>

                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Hotel Comfort Tier
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
                  {stayTiers.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setForm({ ...form, stayTier: tier.id })}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        form.stayTier === tier.id
                          ? 'bg-turquoise-50 border-turquoise-600 ring-1 ring-turquoise-600'
                          : 'bg-slate-50 border-slate-200 hover:border-turquoise-400'
                      }`}
                    >
                      <span className="block font-bold text-sm text-navy-900">
                        {tier.label}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {tier.desc}
                      </span>
                    </button>
                  ))}
                </div>

                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Travel Style &amp; Interests
                </label>
                <div className="flex flex-wrap gap-2 mb-5">
                  {interestOptions.map((item) => {
                    const selected = form.interests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleInterest(item)}
                        className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#FFCC00] text-[#004220]'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-6 text-sm text-slate-700">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.needFlights}
                      onChange={(e) => setForm({ ...form, needFlights: e.target.checked })}
                      className="w-4 h-4 accent-turquoise-600 rounded"
                    />
                    Include Flight Booking Assistance
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.needVisa}
                      onChange={(e) => setForm({ ...form, needVisa: e.target.checked })}
                      className="w-4 h-4 accent-turquoise-600 rounded"
                    />
                    Include Visa Documentation Guidance
                  </label>
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div className="pt-6 border-t border-slate-100">
                <h2 className="text-xl font-bold text-navy-900 flex items-center gap-2 mb-4">
                  <span className="w-7 h-7 rounded-lg bg-navy-900 text-turquoise-400 text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  Your Contact Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Special Requests (Celebrations, Dietary, Senior Accessibility, etc.)
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Tell us anything else that will make your trip memorable..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500 focus:bg-white"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                  {error}
                </div>
              )}

              {submitted ? (
                <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    Trip Enquiry Prepared!
                  </div>
                  <p className="text-sm text-emerald-700">
                    Your itinerary brief is ready. In this frontend preview, no
                    automated server payment or booking is processed—send your
                    brief directly to our travel desk via WhatsApp or email
                    below.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={buildWhatsAppUrl(buildSummaryText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Summary on WhatsApp
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                        `Custom Trip Enquiry - ${form.destination || form.region}`
                      )}&body=${encodeURIComponent(buildSummaryText())}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold"
                    >
                      Open in Email App
                    </a>
                  </div>
                </div>
              ) : (
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-navy-900 hover:bg-turquoise-600 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Generate Itinerary Request
                </button>
              )}
            </form>

            {/* Right Live Trip Brief Preview */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-navy-950 text-white rounded-3xl p-6 sm:p-7 shadow-xl border border-navy-800 space-y-5">
              <div className="flex items-center gap-2 text-turquoise-400 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                Live Trip Summary
              </div>
              <h3 className="text-2xl font-bold leading-snug">
                {form.destination || `${form.region} Custom Journey`}
              </h3>

              <div className="space-y-3.5 text-sm border-y border-white/10 py-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-slate-400">
                    <MapPin className="w-4 h-4 text-turquoise-400" />
                    Region
                  </span>
                  <span className="font-semibold">{form.region}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-slate-400">
                    <Calendar className="w-4 h-4 text-turquoise-400" />
                    Duration
                  </span>
                  <span className="font-semibold">{form.days} Days</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-slate-400">
                    <Users className="w-4 h-4 text-turquoise-400" />
                    Travellers
                  </span>
                  <span className="font-semibold">
                    {form.adults} Adults, {form.children} Children
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-slate-400">
                    <Hotel className="w-4 h-4 text-turquoise-400" />
                    Stay Tier
                  </span>
                  <span className="font-semibold">{form.stayTier}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-slate-400">
                    <Wallet className="w-4 h-4 text-turquoise-400" />
                    Budget
                  </span>
                  <span className="font-semibold text-right text-xs sm:text-sm">
                    {form.budget}
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-xs uppercase tracking-wider text-slate-400 font-semibold mb-2">
                  Selected Interests
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {form.interests.length > 0 ? (
                    form.interests.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-white/10 text-turquoise-300 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-slate-400">
                      Open to advisor recommendations
                    </span>
                  )}
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(buildSummaryText())}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Quick Discuss on WhatsApp
              </a>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
