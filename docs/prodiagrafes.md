# Website Coach — Προδιαγραφές (DIY, δωρεάν / οικονομικά εργαλεία)

Αντικαθιστά την πρόταση με Success Hype+ / Systeme.io. Όλα τα στήνει και τα διαχειρίζεται ο ίδιος ο coach. Το site είναι στατικό (Astro) και φιλοξενείται δωρεάν. Κάθε λειτουργία καλύπτεται από ένα δωρεάν εργαλείο με επιλογή αναβάθμισης.

Οι τιμές και τα όρια είναι από έρευνα Δεκεμβρίου 2026. Επιβεβαιώστε τα στις σελίδες τιμών πριν τη δέσμευση.

---

## 1. Stack

| Ανάγκη | Εργαλείο | Κόστος | Σημείωση |
|---|---|---|---|
| Website | Astro (αυτό το repo) | 0 € | Στατικό, γρήγορο, επεξεργασία κειμένων σε αρχεία `.astro` |
| Hosting | Cloudflare Pages | 0 € | Επιτρέπει εμπορική χρήση. Το Vercel Hobby και το GitHub Pages **δεν** επιτρέπουν εμπορικά sites. |
| Domain | `.gr` από Έλληνα registrar (π.χ. Papaki, Top.Host) | ~10–20 €/έτος | DNS στο Cloudflare (δωρεάν) |
| Email υποδοχής | Cloudflare Email Routing → Gmail | 0 € | `info@domain.gr` προωθείται στο προσωπικό inbox |
| Newsletter, lead magnet, αυτοματισμοί email | Brevo Free | 0 € | 300 emails/ημέρα, έως 100.000 επαφές, double opt-in, automations |
| CRM / pipeline | Brevo Sales CRM (περιλαμβάνεται) ή Google Sheets | 0 € | Αρκεί για λίγες δεκάδες πελάτες |
| Ημερολόγιο κρατήσεων | Cal.com Free (1 χρήστης) | 0 € | Ερωτηματολόγιο, υπενθυμίσεις, Google Meet/Zoom, πληρωμή μέσω Stripe |
| Πληρωμές coaching | Stripe Payment Links | Μόνο προμήθεια ανά συναλλαγή | Κανένα μηνιαίο πάγιο |
| Courses / ebooks (φάση 2) | Payhip ή Stripe Managed Payments | Προμήθεια ανά πώληση | Βλ. §5 |
| Στατιστικά | Cloudflare Web Analytics | 0 € | Χωρίς cookies ⇒ δεν χρειάζεται cookie banner |
| Social media | Meta Business Suite (FB/IG), Buffer Free | 0 € | Προγραμματισμός posts |
| Παραστατικά | Εφαρμογή «timologio» ΑΑΔΕ ή πάροχος του λογιστή | 0 € ή χαμηλό | Διαβίβαση στο myDATA — να επιβεβαιωθεί με λογιστή |

**Ετήσιο πάγιο κόστος στο ξεκίνημα: μόνο το domain.**

Όρια που θα φέρουν αναβάθμιση:
- **Brevo:** 300 emails/ημέρα. Λίστα 1.000 ατόμων σημαίνει αποστολή σε 4 μέρες. Το Starter κοστίζει ~9 €/μήνα.
- **MailerLite:** το δωρεάν πλάνο έπεσε στους 250 συνδρομητές. Γι' αυτό προτιμάται το Brevo.
- **Cal.com:** μόνο 1 χρήστης στο δωρεάν πλάνο.

---

## 2. Χάρτης site

| URL | Σελίδα | Κύριο CTA |
|---|---|---|
| `/` | Αρχική | Κλείσε δωρεάν γνωριμία |
| `/sxetika` | Σχετικά με εμένα | Κλείσε γνωριμία |
| `/ypiresies` | Υπηρεσίες & πακέτα | Αγορά (Stripe) / γνωριμία |
| `/martyries` | Μαρτυρίες | Κλείσε γνωριμία |
| `/epikoinonia` | Κράτηση & επικοινωνία | Ημερολόγιο Cal.com |
| `/elegxe-email` | «Έλεγξε το email σου» μετά την εγγραφή | — |
| `/efxaristo` | Επιβεβαίωση εγγραφής + λήψη lead magnet | Κλείσε γνωριμία |
| `/aporrito` | Πολιτική απορρήτου | — |
| `/oroi` | Όροι παροχής υπηρεσιών | — |

### Αρχική — ενότητες
1. Hero: πρόταση αξίας + CTA γνωριμίας.
2. Για ποιον είναι: 3–4 προβλήματα του ιδανικού πελάτη.
3. Η μέθοδος σε 3 βήματα.
4. Πακέτα συνεργασίας (σύνοψη).
5. Μαρτυρίες.
6. Lead magnet: φόρμα newsletter.
7. Σύντομο «Ποιος είμαι».
8. FAQ.
9. Τελικό CTA.

---

## 3. Ροές

### 3.1 Newsletter / lead magnet
1. Ο επισκέπτης συμπληρώνει τη φόρμα του site: όνομα, email, checkbox συγκατάθεσης (μη προεπιλεγμένο).
2. Η φόρμα στέλνει στο `/api/subscribe` (`lib/subscribe.js`, ως Vercel Function `api/subscribe.js` ή Cloudflare Pages Function `functions/api/subscribe.js`). Η function καλεί το Brevo API με **double opt-in**.
3. Ο επισκέπτης βλέπει τη σελίδα `/elegxe-email`. Το Brevo στέλνει email επιβεβαίωσης.
4. Με το κλικ επιβεβαίωσης μπαίνει στη λίστα και καταλήγει στο `/efxaristo`, με link λήψης του lead magnet.
5. Ένα automation του Brevo στέλνει σειρά καλωσορίσματος (3–5 emails), με link κράτησης στο τέλος.

Η φόρμα είναι HTML του site, όχι embed του Brevo. Έτσι κρατά το design του site και δεν φορτώνει scripts τρίτων.

### 3.2 Discovery call
1. Το κουμπί «Κλείσε γνωριμία» οδηγεί στο `/epikoinonia`.
2. Το ημερολόγιο Cal.com φορτώνει **μόνο όταν ο επισκέπτης πατήσει το κουμπί**, γιατί πρόκειται για περιεχόμενο τρίτου.
3. Το Cal.com κάνει ερωτήσεις πριν την κράτηση (στόχος, χρονοδιάγραμμα) και δημιουργεί link Google Meet/Zoom. Στέλνει επίσης υπενθυμίσεις 24 ώρες και 1 ώρα πριν.
4. Μετά το call, ο πελάτης καταχωρείται στο CRM του Brevo: Νέα κράτηση → Έγινε call → Πρόταση → Πελάτης / Χαμένο.

### 3.3 Πώληση πακέτου coaching
- Κάθε πακέτο έχει ένα Stripe Payment Link (εφάπαξ ή δόσεις), που μπαίνει στο `src/config.ts`.
- Στο Stripe ενεργοποιείται το checkbox αποδοχής όρων, με link προς το `/oroi`.
- Μετά την πληρωμή εκδίδεται το παραστατικό (myDATA).

---

## 4. Νομικά / GDPR

- **Χωρίς cookie banner:** το site δεν χρησιμοποιεί cookies, fonts της Google ή pixels. Τα fonts φιλοξενούνται τοπικά και τα στατιστικά (Cloudflare) δεν χρησιμοποιούν cookies. Το Cal.com φορτώνει μόνο με ενέργεια του χρήστη.
  - **Αν μπει Meta Pixel ή Google Analytics, χρειάζεται cookie banner με προηγούμενη συγκατάθεση.**
- **Πολιτική απορρήτου:** αναφέρει Cloudflare, Brevo, Cal.com, Stripe ως εκτελούντες επεξεργασία. Υπάρχει πρότυπο στο `/aporrito`, που πρέπει να ελεγχθεί.
- **Όροι παροχής υπηρεσιών:** ακυρώσεις, no-show, επιστροφές, εμπιστευτικότητα, ψηφιακά προϊόντα. Ενημέρωση για το δικαίωμα υπαναχώρησης 14 ημερών.
- **Δήλωση ότι το coaching δεν είναι ψυχοθεραπεία ή ιατρική συμβουλή.**
- **Στοιχεία επιχείρησης στο footer:** επωνυμία, ΑΦΜ, διεύθυνση, email.
- **Μαρτυρίες:** μόνο με γραπτή συγκατάθεση του πελάτη.

Τα πρότυπα νομικών κειμένων δεν είναι νομική συμβουλή. Χρειάζεται έλεγχος από δικηγόρο ή λογιστή.

---

## 5. Φάση 2 — courses, ebooks, webinars

| Επιλογή | Πλεονεκτήματα | Μειονεκτήματα |
|---|---|---|
| **Payhip** (δωρεάν πλάνο, προμήθεια ανά πώληση) | Φιλοξενεί courses και ebooks, έχει member area, χειρίζεται ΦΠΑ ΕΕ | Branding Payhip, υψηλότερη προμήθεια |
| **Stripe Managed Payments** (merchant of record) | Το Stripe αναλαμβάνει ΦΠΑ/OSS | Χρειάζεται δική σας φιλοξενία περιεχομένου (π.χ. Bunny Stream για video) |
| ~~Lemon Squeezy~~ | — | Κλείνει: ο διάδοχός του είναι το Stripe Managed Payments |

**Evergreen webinar:** μαγνητοσκοπημένο video στο YouTube (μη καταχωρισμένο) ή στο Bunny Stream. Μπαίνει σε σελίδα του site, με εγγραφή μέσω της ίδιας φόρμας Brevo και ξεχωριστή λίστα.

---

## 6. Τεχνικές ρυθμίσεις (μία φορά)

1. **Domain → Cloudflare DNS:** αλλάζετε τους nameservers στον registrar.
2. **Cloudflare Pages:** σύνδεση με αυτό το GitHub repo. Build command `npm run build`, output `dist`. Custom domain `domain.gr` + `www`.
3. **Μεταβλητές περιβάλλοντος στο Cloudflare Pages** (Settings → Variables, ως *Secret*): `BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_DOI_TEMPLATE_ID`.
4. **Brevo:**
   - Λίστα «Newsletter» και template double opt-in.
   - Επαλήθευση domain αποστολής (SPF/DKIM) και DMARC (`p=none` στην αρχή).
   - Automation καλωσορίσματος.
5. **Cloudflare Email Routing:** `info@domain.gr` → Gmail.
6. **Cal.com:**
   - Event «Γνωριμία 20′» με ερωτήσεις.
   - Σύνδεση Google Calendar και Google Meet.
   - Link στο `src/config.ts`.
7. **Stripe:** ένα Payment Link ανά πακέτο, στο `src/config.ts`.
8. **Cloudflare Web Analytics:** ενεργοποίηση για το site.

**Προσοχή στο SPF:** επιτρέπεται μόνο **μία** εγγραφή SPF ανά domain. Το Cloudflare Email Routing και το Brevo πρέπει να μπουν στην ίδια εγγραφή (`v=spf1 include:_spf.mx.cloudflare.net include:spf.brevo.com ~all`). Αλλιώς τα emails θα πηγαίνουν στα spam. Επιβεβαιώστε τα ακριβή includes στις οδηγίες κάθε υπηρεσίας.

---

## 7. Δοκιμές πριν το launch

1. **Newsletter:** εγγραφή → email επιβεβαίωσης → `/efxaristo` → η επαφή στη λίστα του Brevo → το email δεν πάει spam (mail-tester ≥ 9/10).
2. **Κράτηση:** δοκιμαστική κράτηση → πρόσκληση με link Meet → υπενθύμιση → ακύρωση.
3. **Πληρωμή:** Payment Link σε test mode Stripe.
4. **Απόρρητο:** με το DevTools Network ανοιχτό, καμία κλήση σε Google, Meta ή Cal.com πριν το κλικ στο ημερολόγιο.
5. **Κινητό:** όλες οι σελίδες σε iPhone και Android.

---

## 8. Τι συμπληρώνει ο coach

Όλα τα στοιχεία βρίσκονται στο `src/config.ts` και τα κείμενα στο `src/pages/*.astro`. Σημεία με `[ΣΥΜΠΛΗΡΩΣΤΕ]` πρέπει να αλλάξουν.

- Όνομα, επωνυμία, ΑΦΜ, διεύθυνση, email, τηλέφωνο
- Niche και πρόταση αξίας
- Πακέτα, τιμές, Stripe links
- Link Cal.com
- Lead magnet (PDF στο `public/`)
- Φωτογραφίες (`public/images/`)
- Μαρτυρίες (με συγκατάθεση)

---

## Πηγές
- [Brevo — Free plan limits](https://help.brevo.com/hc/en-us/articles/208580669)
- [MailerLite — Free plan](https://www.mailerlite.com/free-plan)
- [Cal.com — Pricing](https://cal.com/pricing)
- [Lemon Squeezy — 2026 update](https://www.lemonsqueezy.com/blog/2026-update)
- [Stripe Managed Payments terms](https://stripe.com/nz/legal/managed-payments)
- [Your Europe — Cookies & online privacy](https://europa.eu/youreurope/business/growing/digitalising/online-privacy/index_el.htm)
- [Your Europe — Δικαίωμα υπαναχώρησης](https://europa.eu/youreurope/citizens/consumers/shopping/returns/indexamp_el.htm)
