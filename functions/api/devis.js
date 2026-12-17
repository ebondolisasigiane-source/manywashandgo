/**
 * Cloudflare Pages Function : POST /api/devis
 * Reçoit le formulaire de devis, le vérifie côté serveur, puis l'envoie par e-mail via Resend.
 *
 * Variables à définir dans Cloudflare (Pages > Settings > Variables and Secrets) :
 *   RESEND_API_KEY  (secret)  clé API Resend
 *   DEVIS_TO        adresse qui reçoit les demandes (défaut : Infos@manywashandgo.cd)
 *   DEVIS_FROM      expéditeur vérifié dans Resend (défaut : MANY WASH AND GO <devis@manywashandgo.cd>)
 */

const FIELDS = {
  nom: { required: true, min: 2, max: 80, label: 'Nom' },
  entreprise: { required: false, min: 0, max: 100, label: 'Entreprise' },
  telephone: { required: true, min: 6, max: 20, label: 'Téléphone' },
  email: { required: false, min: 0, max: 120, label: 'E-mail' },
  service: { required: true, min: 2, max: 80, label: 'Service' },
  lieu: { required: true, min: 3, max: 150, label: 'Lieu' },
  date: { required: false, min: 0, max: 10, label: 'Date souhaitée' },
  message: { required: true, min: 10, max: 2000, label: 'Message' },
};

const MAX_BODY = 20000;
const MIN_DELAY_MS = 3000;

const redirect = (request, path) =>
  new Response(null, { status: 303, headers: { Location: new URL(path, request.url).toString() } });

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Retire les caractères de contrôle (sauf retours à la ligne dans le message)
const clean = (v, multiline) =>
  String(v ?? '')
    .replace(multiline ? /[\u0000-\u0009\u000B-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, '')
    .trim();

export async function onRequestPost({ request, env }) {
  // 1) Le formulaire doit venir de notre propre site
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) {
    return new Response('Origine refusée', { status: 403 });
  }

  // 2) Taille et type de la requête
  const length = Number(request.headers.get('Content-Length') || 0);
  if (length > MAX_BODY) return new Response('Requête trop volumineuse', { status: 413 });
  const type = request.headers.get('Content-Type') || '';
  if (!/application\/x-www-form-urlencoded|multipart\/form-data/.test(type)) {
    return new Response('Type de contenu refusé', { status: 415 });
  }

  let form;
  try {
    form = await request.formData();
  } catch {
    return redirect(request, '/devis/?erreur=1');
  }

  // 3) Anti-spam : champ piège, délai minimum, liens. Un robot est renvoyé vers « Merci » sans envoi.
  const openedAt = Number(form.get('_t'));
  const message = clean(form.get('message'), true);
  const links = (message.match(/https?:\/\/|www\./gi) || []).length;
  if (clean(form.get('bot-field')) !== '' || !openedAt || Date.now() - openedAt < MIN_DELAY_MS || links > 2) {
    return redirect(request, '/merci/');
  }

  // 4) Validation de chaque champ (le navigateur peut être contourné)
  const data = {};
  for (const [name, rule] of Object.entries(FIELDS)) {
    const value = name === 'message' ? message : clean(form.get(name));
    if ((rule.required && value.length < rule.min) || value.length > rule.max) {
      return redirect(request, '/devis/?erreur=1');
    }
    data[name] = value;
  }
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) return redirect(request, '/devis/?erreur=1');
  const digits = data.telephone.replace(/\D/g, '').length;
  if (!/^[+\d][\d\s().-]*$/.test(data.telephone) || digits < 9 || digits > 15) return redirect(request, '/devis/?erreur=1');
  if (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date)) return redirect(request, '/devis/?erreur=1');
  if (clean(form.get('consentement')) !== 'oui') return redirect(request, '/devis/?erreur=1');

  if (!env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY manquante');
    return redirect(request, '/devis/?erreur=1');
  }

  // 5) Envoi de l'e-mail
  const rows = Object.entries(FIELDS)
    .filter(([name]) => data[name])
    .map(
      ([name, rule]) =>
        `<tr><td style="padding:6px 12px;font-weight:700;vertical-align:top">${rule.label}</td><td style="padding:6px 12px;white-space:pre-wrap">${escapeHtml(data[name])}</td></tr>`,
    )
    .join('');
  const text = Object.entries(FIELDS)
    .filter(([name]) => data[name])
    .map(([name, rule]) => `${rule.label} : ${data[name]}`)
    .join('\n');

  const payload = {
    from: env.DEVIS_FROM || 'MANY WASH AND GO <devis@manywashandgo.cd>',
    to: [env.DEVIS_TO || 'Infos@manywashandgo.cd'],
    subject: `Nouvelle demande de devis : ${data.service} (${data.nom})`.slice(0, 150),
    html: `<h2 style="font-family:sans-serif;color:#0a1f5c">Nouvelle demande de devis</h2><table style="font-family:sans-serif;font-size:15px;border-collapse:collapse">${rows}</table>`,
    text,
  };
  if (data.email) payload.reply_to = data.email;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error('Resend', res.status, await res.text());
      return redirect(request, '/devis/?erreur=1');
    }
  } catch (err) {
    console.error('Resend injoignable', err);
    return redirect(request, '/devis/?erreur=1');
  }

  return redirect(request, '/merci/');
}

// Toute autre méthode (GET, etc.) est refusée
export const onRequest = () => new Response('Méthode non autorisée', { status: 405, headers: { Allow: 'POST' } });
