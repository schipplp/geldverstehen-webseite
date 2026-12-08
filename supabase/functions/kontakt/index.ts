// Edge Function „kontakt" (Supabase-Projekt GELD VERSTEHEN).
//
// Nimmt das Kontaktformular der Seite /kontakt entgegen
// (src/components/KontaktForm.astro) und schickt die Nachricht über Resend
// als E-Mail weiter. Aufbau wie supabase/functions/coaching-bewerbung.
//
// Secrets (Supabase → Edge Functions → Secrets, projektweit):
//   RESEND_API_KEY      Pflicht (dasselbe wie bei der Coaching-Bewerbung).
//   KONTAKT_EMPFAENGER  optional, Standard: mail@geldverstehen.de
//   KONTAKT_ABSENDER    optional, Standard: siehe unten. Bewusst nicht
//                       mail@geldverstehen.de: Absender = Empfänger lassen
//                       manche Postfächer nicht im Posteingang erscheinen.
//
// Öffentlich aufrufbar (verify_jwt = false). Schutz: nur Aufrufe von der
// eigenen Website (Origin), Honeypot, Längenbegrenzung, fester Empfänger,
// feste Themenliste.
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';

const ERLAUBTE_ORIGINS = [
  'https://geldverstehen.de',
  'https://www.geldverstehen.de',
  'http://localhost:4321',
];
const EMPFAENGER = Deno.env.get('KONTAKT_EMPFAENGER') ?? 'mail@geldverstehen.de';
const ABSENDER = Deno.env.get('KONTAKT_ABSENDER') ?? 'GELD VERSTEHEN Kontaktformular <kontaktformular@geldverstehen.de>';
const THEMEN = ['GELD VERSTEHEN App', 'Frage für den Podcast', 'Presse', 'Kooperation', 'Sonstiges'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

Deno.serve(async (req: Request) => {
  const origin = req.headers.get('Origin') ?? '';
  const erlaubt = ERLAUBTE_ORIGINS.includes(origin);
  const cors = {
    'Access-Control-Allow-Origin': erlaubt ? origin : ERLAUBTE_ORIGINS[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    Vary: 'Origin',
  };
  const antwort = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (req.method !== 'POST') return antwort(405, { success: false, error: 'method' });
  if (!erlaubt) return antwort(403, { success: false, error: 'origin' });

  let d: Record<string, unknown>;
  try {
    d = await req.json();
  } catch {
    return antwort(400, { success: false, error: 'json' });
  }
  const feld = (k: string, max: number) => String(d[k] ?? '').trim().slice(0, max);

  // Honeypot: Bots füllen das versteckte Feld aus — still „Erfolg" melden.
  if (d.botcheck) {
    console.log('Honeypot ausgefüllt, nichts versendet');
    return antwort(200, { success: true });
  }

  const name = feld('name', 100);
  const email = feld('email', 200);
  const thema = THEMEN.includes(feld('thema', 60)) ? feld('thema', 60) : 'Sonstiges';
  const nachricht = feld('nachricht', 5000);
  if (!name || !EMAIL_RE.test(email) || !nachricht) return antwort(400, { success: false, error: 'felder' });

  const key = Deno.env.get('RESEND_API_KEY');
  if (!key) return antwort(503, { success: false, error: 'nicht-eingerichtet' });

  const zeilen: [string, string][] = [
    ['Name', name],
    ['E-Mail', email],
    ['Thema', thema],
    ['Nachricht', nachricht],
  ];
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: ABSENDER,
      to: [EMPFAENGER],
      reply_to: email,
      subject: `Kontakt (${thema}): ${name}`,
      text: zeilen.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<table cellpadding="6" style="font-family:sans-serif;font-size:15px">${zeilen
        .map(([k, v]) => `<tr><td valign="top"><strong>${k}</strong></td><td>${esc(v).replace(/\n/g, '<br>')}</td></tr>`)
        .join('')}</table>`,
    }),
  });
  if (!res.ok) {
    console.error('Resend-Fehler', res.status, await res.text());
    return antwort(502, { success: false, error: 'versand' });
  }
  const { id } = await res.json().catch(() => ({ id: null }));
  console.log('An Resend übergeben', { id, an: EMPFAENGER, von: ABSENDER });
  return antwort(200, { success: true });
});
