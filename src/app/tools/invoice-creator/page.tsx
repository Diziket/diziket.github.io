import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { InvoiceGenerator } from "@/components/invoice/InvoiceGenerator";

export const metadata: Metadata = {
  title: "Free invoice generator: GST invoice to PDF",
  description:
    "Make a professional invoice in minutes: six layouts, your logo and colours, GST, discounts, bank and UPI details, then download an A4 PDF. Free, and nothing leaves your browser.",
  alternates: { canonical: "/tools/invoice-creator" },
};

const FAQS = [
  {
    q: "Is the invoice generator free?",
    a: "Yes. Make and download as many invoices as you like. There's no sign-up.",
  },
  {
    q: "Where are my details stored?",
    a: "Only in your own browser, so your last invoice is still there when you come back. Nothing is sent to Diziket. Use Clear form to remove it.",
  },
  {
    q: "Can I make a GST invoice?",
    a: "Yes. Add your GSTIN, your client's GSTIN and the place of supply, choose whether tax is added on top or already included in your prices, and show it as one GST line or split into CGST and SGST.",
  },
  {
    q: "Can I add my logo and a payment QR code?",
    a: "Yes. Both images stay on your device and appear on the PDF, along with your bank details, UPI ID and a payment link if you add them.",
  },
  {
    q: "What does the PDF look like?",
    a: "A single A4 page that matches the live preview exactly, in the layout and colours you picked. It downloads straight away, with no print dialog.",
  },
];

export default function InvoiceCreatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="bg-dots relative">
        <div
          aria-hidden="true"
          className="blob absolute top-[-240px] left-1/2 -ml-[380px] size-[760px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(31,79,224,0.13), rgba(14,165,196,0.05) 45%, transparent 70%)" }}
        />
        <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-6 px-6 pt-[clamp(130px,14vw,180px)] pb-[clamp(48px,6vw,72px)] text-center">
          <nav aria-label="Breadcrumb" className="text-[15px] text-muted">
            <Link href="/tools" className="text-brand hover:text-ink">
              Free tools
            </Link>{" "}
            / Invoice generator
          </nav>
          <h1 data-reveal="focus" className="m-0 max-w-[16ch] font-display text-[clamp(42px,6.4vw,84px)] leading-[0.98] font-semibold tracking-[-0.04em] text-balance">
            Free invoice generator
          </h1>
          <p data-reveal="rise" className="m-0 max-w-[620px] text-[19px] leading-[1.6] text-pretty text-muted">
            Fill in your details, watch the invoice build as you type, and download an A4 PDF. GST-ready, with your logo,
            colours and payment details. Nothing leaves your browser.
          </p>
        </div>
      </section>

      <section aria-label="Invoice generator" className="bg-dots-soft py-[clamp(40px,5vw,64px)]">
        <InvoiceGenerator />
      </section>

      <section aria-labelledby="inv-faq-title" className="bg-dots">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 pt-[clamp(80px,10vw,120px)] pb-[clamp(56px,7vw,88px)] lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <h2 id="inv-faq-title" className="m-0 font-display text-[clamp(32px,4vw,52px)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">
            Questions about the invoice generator
          </h2>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
            {FAQS.map((f) => (
              <li key={f.q}>
                <details className="group rounded-2xl border border-line-soft bg-white shadow-[0_10px_28px_-18px_rgba(10,13,26,0.18)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[17px] font-semibold text-ink sm:px-6 [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="flex size-8 flex-none items-center justify-center rounded-full bg-surface transition-[transform,background-color,color] duration-300 group-open:rotate-180 group-open:bg-brand group-open:text-white">
                      <ChevronDown className="size-4" strokeWidth={2.4} />
                    </span>
                  </summary>
                  <p className="m-0 px-5 pb-5 text-[16px] leading-[1.6] text-pretty text-muted sm:px-6">{f.a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
