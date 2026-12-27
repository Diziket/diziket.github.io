import type { Metadata } from "next";
import { AboutPage } from "@/components/design/About";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About us: the team behind Diziket",
  description: "Diziket is a remote team of marketers, designers and engineers. We started with a blog in 2020 and now build software, AI and growth for businesses in five countries.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <PageShell cta={false}>
      <AboutPage />
    </PageShell>
  );
}
