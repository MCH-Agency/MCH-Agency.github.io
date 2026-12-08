// Facts shared by every page. Change them here, once.
export const SITE = {
  // Address of the site (link previews, canonical). Switch to https://mch-agency.com the day the site replaces it.
  url: 'https://mch-agency.github.io',
  // Test version: keep search engines out. Set to true the day the site replaces mch-agency.com.
  indexable: false,
  title: 'MCH-Agency · Demandes de devis exclusives pour le bâtiment',
  description:
    '30 à 45 demandes de devis exclusives par mois pour les entreprises du bâtiment et de l’habitat. Système en place en 14 jours. Diagnostic offert de 20 minutes.',
  cta: 'Réserver mon diagnostic offert',
  // GoHighLevel calendar « Diagnostic offert » (20 min), the same one as on mch-agency.com.
  // The visitor picks a slot, then fills the form 7J58c1whmhlmt0ykCvHS attached to it.
  ghlCalendarId: 'FCFWmROaOw7ZQFubFEb6',
  googleReviewsUrl: 'https://share.google/8h1pHP639eH7l2G0h',
  socials: {
    instagram: 'https://www.instagram.com/charles.michelesi',
    linkedin: 'https://www.linkedin.com/in/charles-michelesi/',
    youtube: 'https://www.youtube.com/@CharlesMichelesi',
  },
} as const
