// Στοιχεία του coach που δεν αλλάζουν με τη γλώσσα. Τα κείμενα είναι στο src/i18n.ts.
// Concept project για portfolio: ο coach, τα στοιχεία, οι τιμές και οι μαρτυρίες είναι φανταστικά.
// Οι τιμές επικοινωνίας είναι επίτηδες μη πραγματικές (example.com, αριθμός που δεν καλείται).
export const site = {
  // true = η φόρμα και το ημερολόγιο δεν καλούν τρίτες υπηρεσίες, δείχνουν demo επιβεβαίωση
  demo: true,
  url: 'https://coach-eight-iota.vercel.app',
  name: 'Νικόλαος Βλαχάκης',
  nameEn: 'Nikolaos Vlachakis',
  role: 'Life & Career Coach',
  email: 'hello@example.com',
  phone: '+30 210 000 0000',
  whatsapp: '302100000000', // μόνο ψηφία, για wa.me link
  business: {
    legalName: 'Βλαχάκης Νικόλαος',
    vat: '000000000',
    address: 'Αθήνα',
  },
  // Cal.com: username/event. Δεν χρησιμοποιείται όσο demo = true.
  calLink: 'demo/gnorimia',
  leadMagnet: '/odigos.pdf',
};

// Τιμές και Stripe Payment Links. Τα κείμενα κάθε πακέτου είναι στο i18n.ts, με την ίδια σειρά.
export const packages = [
// sessions: how many 60-minute sessions; weeks: the session weeks on a 24-week calendar.
  { price: '90 €', stripeLink: '', sessions: 1, weeks: [1] },
  { price: '540 €', stripeLink: '', featured: true, sessions: 6, weeks: [1, 3, 5, 7, 9, 11] },
  { price: '960 €', stripeLink: '', sessions: 12, weeks: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23] },
];
