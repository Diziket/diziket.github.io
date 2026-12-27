import type { Metadata } from "next";
import { PricingPage } from "@/components/design/Pricing";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Pricing: websites, SEO, ads and more",
  description: "Clear starting prices for Diziket's websites, apps, SEO, ads, social media and design work. Book a free call for a fixed quote.",
  alternates: { canonical: "/pricing" },
};

export default function Page() {
  return (
    <PageShell cta={false}>
      <PricingPage />
    </PageShell>
  );
}
