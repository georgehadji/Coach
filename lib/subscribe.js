// POST /api/subscribe — newsletter signup through Brevo with double opt-in.
// Shared by api/subscribe.js (Vercel) and functions/api/subscribe.js (Cloudflare Pages).
// Required env vars (as secrets): BREVO_API_KEY, BREVO_LIST_ID, BREVO_DOI_TEMPLATE_ID
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 8 * 1024; // a real signup is well under 1 KB

const text = (body, status) =>
  new Response(body, {
    status,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' },
  });

// Only accept posts from this site's own pages (blocks cross-site form posts).
const crossSite = (request, origin) => {
  const from = request.headers.get('origin');
  if (from && from !== origin) return true;
  return request.headers.get('sec-fetch-site') === 'cross-site';
};

// The name goes into an email template: drop control characters and markup.
const cleanName = (v) => String(v ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 100);

export async function handleSubscribe(request, env) {
  const origin = new URL(request.url).origin;

  if (crossSite(request, origin)) return text('Μη έγκυρο αίτημα.', 403);
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY) return text('Μη έγκυρο αίτημα.', 413);
  if (!env.BREVO_API_KEY || !env.BREVO_LIST_ID || !env.BREVO_DOI_TEMPLATE_ID) {
    console.error('Subscribe: Brevo settings missing');
    return text('Η εγγραφή δεν είναι διαθέσιμη αυτή τη στιγμή.', 503);
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return text('Μη έγκυρο αίτημα.', 400);
  }

  // Honeypot: bots fill the hidden field, people don't. Pretend success.
  if (form.get('website')) return Response.redirect(`${origin}/elegxe-email`, 303);

  const email = String(form.get('email') ?? '').trim().toLowerCase();
  const name = cleanName(form.get('name'));

  if (form.get('consent') !== 'yes') return text('Χρειάζεται η συγκατάθεσή σας για την εγγραφή.', 400);
  if (email.length > 254 || !EMAIL_RE.test(email)) return text('Μη έγκυρο email.', 400);

  try {
    const res = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
      method: 'POST',
      headers: {
        'api-key': env.BREVO_API_KEY,
        'content-type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        email,
        attributes: name ? { FIRSTNAME: name } : {},
        includeListIds: [Number(env.BREVO_LIST_ID)],
        templateId: Number(env.BREVO_DOI_TEMPLATE_ID),
        redirectionUrl: `${origin}/efxaristo`,
      }),
    });
    if (!res.ok) {
      console.error('Brevo error', res.status); // body left out: it can echo the visitor's email
      return text('Κάτι πήγε στραβά. Δοκιμάστε ξανά σε λίγο ή στείλτε μας email.', 502);
    }
  } catch (err) {
    console.error('Brevo unreachable', err?.name);
    return text('Κάτι πήγε στραβά. Δοκιμάστε ξανά σε λίγο ή στείλτε μας email.', 502);
  }

  return Response.redirect(`${origin}/elegxe-email`, 303);
}
