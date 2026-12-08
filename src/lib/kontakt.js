// ============================================================================
// kontakt.js — Versand des Kontaktformulars (components/KontaktForm.astro)
// ----------------------------------------------------------------------------
// Wie beim Coaching (lib/bewerbung.js): Das Formular postet an eine Supabase
// Edge Function (Quelltext: supabase/functions/kontakt/index.ts), die die
// Nachricht über Resend an mail@geldverstehen.de schickt.
//
// Leerer endpoint = Prototyp-Modus, es wird nichts versendet.
// ============================================================================

export const KONTAKT_CONFIG = {
  endpoint: 'https://fivtdlrrhzjeanlpuuyb.supabase.co/functions/v1/kontakt',
};

export const WHATSAPP = 'https://wa.me/message/CVXHIANQ6COPL1';
export const EMAIL = 'mail@geldverstehen.de';
