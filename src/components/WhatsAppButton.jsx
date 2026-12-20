import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5"
    >
      <span className="hidden sm:inline-block px-3.5 py-2 rounded-full bg-navy-900 text-white text-xs font-semibold shadow-lg border border-white/10 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
        WhatsApp Enquiry
      </span>
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-xl transition-transform duration-200 group-hover:scale-105">
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse-ring pointer-events-none" />
        <MessageCircle className="w-7 h-7 relative z-10" />
      </span>
    </a>
  );
}
