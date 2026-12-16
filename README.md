# Coach website

Στατικό site για coach, χτισμένο με [Astro](https://astro.build). Φιλοξενείται δωρεάν στο Cloudflare Pages. Χρησιμοποιεί μόνο δωρεάν ή οικονομικά εργαλεία: Brevo, Cal.com, Stripe Payment Links.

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
| Όνομα, email, ΑΦΜ, Cal.com link, πακέτα, τιμές, Stripe links, μαρτυρίες | `src/config.ts` |
| Κείμενα σελίδων | `src/pages/*.astro` |
| Χρώματα και γραμματοσειρές | `src/layouts/Base.astro` (μεταβλητές `:root`) |
| Φωτογραφίες, PDF lead magnet | `public/` |

Αναζητήστε το `[ΣΥΜΠΛΗΡΩΣΤΕ]` για όσα λείπουν.

## Δημοσίευση (Cloudflare Pages)

1. Cloudflare → Workers & Pages → Create → Pages → Connect to Git → αυτό το repo.
2. Build command `npm run build`, output directory `dist`.
3. Settings → Variables and secrets (ως *Secret*):
   - `BREVO_API_KEY`: Brevo → SMTP & API → API keys
   - `BREVO_LIST_ID`: το ID της λίστας «Newsletter»
   - `BREVO_DOI_TEMPLATE_ID`: το ID του template double opt-in
4. Custom domains → προσθήκη `domain.gr` και `www.domain.gr`.
5. Web Analytics → ενεργοποίηση (χωρίς cookies).

Κάθε `git push` στο `main` ξαναχτίζει το site αυτόματα.
