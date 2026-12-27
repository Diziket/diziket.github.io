import type { Metadata } from "next";
import { AboutPage } from "@/components/design/About";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About us: built from an idea, growing with purpose",
  description:
    "Diziket started in 2021 with freelance website projects and grew into a remote digital growth and technology agency: websites, apps, marketing, design and AI, from one team.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <PageShell cta={false}>
      <AboutPage />
    </PageShell>
  );
}
