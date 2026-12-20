import { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Headphones,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { siteConfig, buildWhatsAppUrl } from '../config/siteConfig';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Holiday Package Enquiry',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  const whatsappBody = `Hello ${siteConfig.agencyName}! Name: ${form.name || '[Your Name]'} | Subject: ${form.subject} | Message: ${form.message || 'I would like to enquire about your travel services.'}`;

  return (
    <div>
      <PageBanner
        eyebrow="Get in Touch"
        title="Contact Our Travel Desk"
        subtitle="Questions about a tour package, flight itinerary, corporate travel, or visa documentation? Reach our advisors anytime."
        image="/images/singapore.jpg"
        breadcrumb="Contact Us"
      />

      <section className="py-12 sm:py-16 bg-[#FAF5E9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Contact Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-navy-900">
                    {siteConfig.agencyName}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Replace placeholder details in{' '}
                    <code className="text-turquoise-600 font-semibold">
                      src/config/siteConfig.js
                    </code>
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Office Address
                      </span>
                      <p className="text-sm font-medium text-navy-900 mt-0.5">
                        {siteConfig.contact.addressLine1}
                        <br />
                        {siteConfig.contact.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Phone / Travel Desk
                      </span>
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="text-sm font-semibold text-navy-900 hover:text-turquoise-600 mt-0.5 inline-block"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Email Address
                      </span>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-sm font-semibold text-navy-900 hover:text-turquoise-600 mt-0.5 inline-block break-all"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-turquoise-50 text-turquoise-600 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Hours &amp; Support
                      </span>
                      <p className="text-sm text-navy-900 font-medium mt-0.5">
                        {siteConfig.contact.officeHours}
                      </p>
                      <p className="text-xs text-turquoise-600 font-semibold mt-0.5">
                        {siteConfig.contact.supportHours}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-sm transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  Instant WhatsApp Enquiry
                </a>
              </div>

              {/* 24/7 Support Card */}
              <div className="rounded-3xl bg-navy-950 text-white p-6 border border-navy-800 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-turquoise-500/20 text-turquoise-400 flex items-center justify-center shrink-0">
                  <Headphones className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-base">
                    24/7 Corporate &amp; On-Trip Desk
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Need urgent flight rebooking, hotel check-in adjustments, or
                    emergency airport transfers? Our support team is on call
                    round-the-clock.
                  </p>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
              <h2 className="text-2xl font-bold text-navy-900 mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Share your travel query below and choose whether to send via
                email or WhatsApp—no payment details are ever requested here.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Enquiry Type
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500"
                    >
                      <option>Holiday Package Enquiry</option>
                      <option>Corporate Flight &amp; Hotel Desk</option>
                      <option>Visa Assistance</option>
                      <option>Custom Group / Event Travel</option>
                      <option>General Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your destination, tentative dates, number of travellers, or corporate requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-turquoise-500 focus:bg-white"
                  />
                </div>

                {sent ? (
                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
                    <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      Enquiry Ready to Send
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-700">
                      Thank you, {form.name}! Since this is a static frontend
                      site, click below to dispatch your enquiry directly over
                      WhatsApp or your email client.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(whatsappBody)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Send via WhatsApp
                      </a>
                      <a
                        href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                          form.subject
                        )}&body=${encodeURIComponent(whatsappBody)}`}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-xs sm:text-sm font-semibold"
                      >
                        Send via Email
                      </a>
                    </div>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-navy-900 hover:bg-turquoise-600 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Submit Enquiry
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
