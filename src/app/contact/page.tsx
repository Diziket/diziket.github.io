import type { Metadata } from "next";
import { ContactPage } from "@/components/design/Contact";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Contact us: book a free call",
  description: "Tell us about your project. Diziket replies within 24 hours. Email, phone or WhatsApp, from India, the UAE, the UK, Canada and the USA.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return (
    <PageShell cta={false}>
      <ContactPage />
    </PageShell>
  );
}
