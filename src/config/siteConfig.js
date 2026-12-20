/**
 * Centralized editable agency configuration.
 * Replace these placeholder values with your real agency details before going live.
 */
export const siteConfig = {
  agencyName: 'EasyAirJourney',
  shortLogoText: '[Your Brand]',
  tagline: 'Personalized Journeys, Corporate Precision & 24/7 Travel Care',
  establishedYear: '2021',
  yearsExperience: '6+',
  contact: {
    phoneDisplay: '+91 9962900799',
    phoneHref: 'tel:+910000000000',
    whatsappNumber: '919962900799',
    whatsappPrefill:
      'Hello! I would like to enquire about a travel package / custom itinerary.',
    email: 'easyairjourney@gmail.com',
    website: 'www.easyairjourney.com',
    addressLine1: '[Your Office Building / Street Address]',
    addressLine2: '[City, State - Postal Code]',
    officeHours: 'Mon – Sat: 9:30 AM – 7:30 PM',
    supportHours: '24/7 Emergency Travel Desk',
  },
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    linkedin: 'https://linkedin.com',
  },
};

export function buildWhatsAppUrl(customMessage) {
  const msg = encodeURIComponent(
    customMessage || siteConfig.contact.whatsappPrefill
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${msg}`;
}
