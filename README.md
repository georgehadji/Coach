# Coach website

Concept project για portfolio: στατικό δίγλωσσο (EL/EN) site για έναν φανταστικό coach, χτισμένο με [Astro](https://astro.build). Live: https://coach-eight-iota.vercel.app. Case study: [docs/case-study.md](docs/case-study.md). Χρησιμοποιεί μόνο δωρεάν ή οικονομικά εργαλεία: Brevo, Cal.com, Stripe Payment Links.

Πλήρεις προδιαγραφές, stack και κόστη: [docs/prodiagrafes.md](docs/prodiagrafes.md).

## Τοπική εκτέλεση

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # tests της φόρμας newsletter
npm run build    # παράγει το dist/
```

## Τι αλλάζω

| Τι | Πού |
|---|---|
| Όνομα, email, ΑΦΜ, Cal.com link, τιμές, Stripe links, `demo` | `src/config.ts` |
| Όλα τα κείμενα (ελληνικά και αγγλικά), μαρτυρίες, διαδρομές | `src/i18n.ts` |
| Διάταξη σελίδων (κοινή για τις δύο γλώσσες) | `src/views/*.astro` |
| Πορτρέτο (βγαίνει αυτόματα σε AVIF/WebP, 3 μεγέθη) | `src/assets/portrait.webp` |
| Χρώματα και γραμματοσειρές | `src/layouts/Base.astro` (μεταβλητές `:root`) |
| PDF οδηγός (πηγή στο `guide/odigos.typ`), OG image | `public/` |

Με `demo: true` η φόρμα και το ημερολόγιο δεν καλούν Brevo ή Cal.com· δείχνουν τις σελίδες επιβεβαίωσης. Για πραγματική χρήση: `demo: false` και τα env vars παρακάτω.

## Δημοσίευση

Το site τρέχει σε Vercel ή Cloudflare Pages χωρίς αλλαγές κώδικα. Η φόρμα newsletter (`lib/subscribe.js`) έχει wrapper για κάθε πλατφόρμα: `api/subscribe.js` για Vercel και `functions/api/subscribe.js` για Cloudflare.

**Προσοχή:** το δωρεάν πλάνο Vercel Hobby επιτρέπει μόνο μη εμπορική χρήση. Για site που πουλά υπηρεσίες χρειάζεται Vercel Pro (~20 $/μήνα) ή Cloudflare Pages (δωρεάν, επιτρέπει εμπορική χρήση).

### Vercel

1. Vercel → Project `coach` → Settings → Environment Variables:
   - `BREVO_API_KEY`
   - `BREVO_LIST_ID`
   - `BREVO_DOI_TEMPLATE_ID`
2. Settings → Git → σύνδεση με αυτό το repo, για αυτόματο deploy σε κάθε push στο `main`.
3. Settings → Domains → προσθήκη `domain.gr`.

Χειροκίνητο deploy: `npx vercel@latest deploy --prod`.

### Cloudflare Pages

1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → αυτό το repo.
2. Build command `npm run build`, output directory `dist`.
3. Settings → Variables and secrets (ως *Secret*):
   - `BREVO_API_KEY`: Brevo → SMTP & API → API keys
   - `BREVO_LIST_ID`: το ID της λίστας «Newsletter»
   - `BREVO_DOI_TEMPLATE_ID`: το ID του template double opt-in
4. Custom domains → προσθήκη `domain.gr` και `www.domain.gr`.
5. Web Analytics → ενεργοποίηση (χωρίς cookies).

Με σύνδεση Git, κάθε `git push` στο `main` ξαναχτίζει το site αυτόματα.
