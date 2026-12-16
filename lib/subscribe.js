// POST /api/subscribe — newsletter signup through Brevo with double opt-in.
// Shared by api/subscribe.js (Vercel) and functions/api/subscribe.js (Cloudflare Pages).
// Required env vars (as secrets): BREVO_API_KEY, BREVO_LIST_ID, BREVO_DOI_TEMPLATE_ID
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const text = (body, status) =>
  new Response(body, { status, headers: { 'content-type': 'text/plain; charset=utf-8' } });

export async function handleSubscribe(request, env) {
  const origin = new URL(request.url).origin;

  let form;
  try {
    form = await request.formData();
  } catch {
    return text('Μη έγκυρο αίτημα.', 400);
  }

  // Honeypot: bots fill the hidden field, people don't. Pretend success.
  if (form.get('website')) return Response.redirect(`${origin}/elegxe-email`, 303);

  const email = String(form.get('email') ?? '').trim().toLowerCase();
  const name = String(form.get('name') ?? '').trim().slice(0, 100);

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
      console.error('Brevo error', res.status, await res.text());
      return text('Κάτι πήγε στραβά. Δοκιμάστε ξανά σε λίγο ή στείλτε μας email.', 502);
    }
  } catch (err) {
    console.error('Brevo unreachable', err);
    return text('Κάτι πήγε στραβά. Δοκιμάστε ξανά σε λίγο ή στείλτε μας email.', 502);
  }

  return Response.redirect(`${origin}/elegxe-email`, 303);
}
