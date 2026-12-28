import "server-only";

// Optional WhatsApp alert to the team's own phone through CallMeBot (free).
// One-time setup: from the phone that should get alerts, send
// "I allow callmebot to send me messages" to +34 644 71 81 99 on WhatsApp, then
// set CALLMEBOT_PHONE (with country code, e.g. 919696315698) and the
// CALLMEBOT_APIKEY it replies with. Without them this does nothing.

const PHONE = process.env.CALLMEBOT_PHONE?.trim();
const KEY = process.env.CALLMEBOT_APIKEY?.trim();

export const canWhatsApp = () => Boolean(PHONE && KEY);

export async function notifyTeamOnWhatsApp(text: string): Promise<void> {
  if (!PHONE || !KEY) return;
  const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(PHONE)}&text=${encodeURIComponent(text)}&apikey=${encodeURIComponent(KEY)}`;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) console.warn(`[whatsapp] CallMeBot returned ${res.status}`);
  } catch (e) {
    console.warn("[whatsapp] alert failed", e);
  }
}

/** wa.me link for a phone number as typed (digits only; 10-digit Indian numbers get 91). */
export function waLink(phone: string): string {
  let d = phone.replace(/\D/g, "");
  if (d.length === 10) d = `91${d}`;
  return `https://wa.me/${d}`;
}
