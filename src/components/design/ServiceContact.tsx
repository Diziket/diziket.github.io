import Link from "next/link";
import { contact } from "@/lib/content";

const PHONE_TEL = contact.phones[0].href.replace("tel:", "");
const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://diziket.com").replace(/\/$/, "");

/**
 * "Let's talk" block at the end of every designed service page: email, phone,
 * WhatsApp (message names this service and links its page), call, and the
 * contact page for anyone who'd rather fill a form or ask for a callback.
 */
export function ServiceContact({
  service,
  path,
  general = false,
  topic,
}: {
  service: string;
  path: string;
  general?: boolean;
  /** How the service reads mid-sentence; defaults to the name in lower case. */
  topic?: string;
}) {
  // general: the Services overview, where no single service is picked yet.
  const text = general
    ? `Hi Diziket, I'd like to know which of your services fit my business. ${SITE_URL}${path}`
    : `Hi Diziket, I'm interested in ${service}. ${SITE_URL}${path}`;
  const whatsapp = `${contact.whatsapp}?text=${encodeURIComponent(text)}`;

  return (
    <div className="dk reveal dz-contact">
      <div aria-hidden="true" className="dz-contact-glow" />
      <div className="dz-contact-copy">
        <span className="dz-contact-eyebrow">CONTACT</span>
        <h2 className="dz-contact-title">Let’s talk.</h2>
        <p className="dz-contact-lead">
          {general
            ? `Tell us about your business and we’ll suggest the right mix of services. We reply ${contact.hours}.`
            : `Tell us about your business and what you need from ${topic ?? service.toLowerCase()}. We reply ${contact.hours}.`}
        </p>
        <div className="dz-contact-lines">
          {contact.emails.map((e) => (
            <a key={e} href={`mailto:${e}`}>
              {e}
            </a>
          ))}
          {contact.phones.map((p) => (
            <a key={p.href} href={p.href}>
              {p.label}
            </a>
          ))}
          <span className="dz-contact-hours">{contact.hours}</span>
        </div>
      </div>

      <div className="dz-contact-card">
        <a className="dz-contact-btn is-wa" href={whatsapp} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="dz-contact-ico">
            <path
              fill="currentColor"
              d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.3 11.3 0 0 0 12.04.72C5.78.72.68 5.82.68 12.08c0 2 .52 3.96 1.52 5.68L.58 23.28l5.65-1.48a11.3 11.3 0 0 0 5.8 1.48h.01c6.26 0 11.36-5.1 11.36-11.36 0-3.03-1.18-5.89-3.33-8.03"
            />
          </svg>
          Chat on WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a className="dz-contact-btn is-call" href={`tel:${PHONE_TEL}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="dz-contact-ico">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          Call now
        </a>
        <div className="dz-contact-or">
          <span>Prefer a form?</span>
          <Link href="/contact" className="dz-contact-link">
            Fill the form or request a callback <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
