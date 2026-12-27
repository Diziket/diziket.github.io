import type { Metadata } from "next";
import { ServicesPage } from "@/components/design/ServicesOverview";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Services: websites, SEO, marketing, design and AI",
  description:
    "Website design and development, apps, SEO, Google Business Profile, social media, paid ads, email, content, design, consultancy and AI services from one Diziket team.",
  alternates: { canonical: "/services" },
};

export default function Page() {
  return (
    <PageShell cta={false}>
      <ServicesPage />
    </PageShell>
  );
}
