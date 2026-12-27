import type { Metadata } from "next";
import { GMBPage } from "@/components/design/GMB";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Google Business Profile (GMB) management",
  description:
    "We set up, verify and manage your Google Business Profile so people nearby find you on Search and Maps, with the right hours, photos and reviews.",
  alternates: { canonical: "/services/google-business-profile" },
};

export default function Page() {
  return (
    <PageShell cta={false}>
      <GMBPage />
    </PageShell>
  );
}
