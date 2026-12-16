// Στοιχεία του coach που δεν αλλάζουν με τη γλώσσα. Τα κείμενα είναι στο src/i18n.ts.
// Concept project για portfolio: ο coach, τα στοιχεία, οι τιμές και οι μαρτυρίες είναι φανταστικά.
// Τα στοιχεία επικοινωνίας και ο ΑΦΜ είναι τυχαία δείγματα για το portfolio.
export const site = {
  // true = η φόρμα newsletter δεν καλεί τρίτες υπηρεσίες, δείχνει demo επιβεβαίωση
  demo: true,
  url: 'https://coach-eight-iota.vercel.app',
  name: 'Νικόλαος Βλαχάκης',
  nameEn: 'Nikolaos Vlachakis',
  role: 'Life & Career Coach',
  email: 'nikolaos@vlachakiscoach.gr',
  phone: '+30 694 518 2736',
  whatsapp: '306945182736', // μόνο ψηφία, για wa.me link
  business: {
    legalName: 'Βλαχάκης Νικόλαος',
    vat: '094827316',
    address: 'Αθήνα',
  },
  // Cal.com: username/event. Δημόσιο demo event του Cal.com, ώσπου να μπει ο λογαριασμός του coach.
  calLink: 'rick/get-rick-rolled',
  leadMagnet: '/odigos.pdf',
};

// Τιμές και Stripe Payment Links. Τα κείμενα κάθε πακέτου είναι στο i18n.ts, με την ίδια σειρά.
export const packages = [
// sessions: how many 60-minute sessions; weeks: the session weeks on a 24-week calendar.
  { price: '90 €', stripeLink: '', sessions: 1, weeks: [1] },
  { price: '540 €', stripeLink: '', featured: true, sessions: 6, weeks: [1, 3, 5, 7, 9, 11] },
  { price: '960 €', stripeLink: '', sessions: 12, weeks: [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23] },
];
