import type { Metadata } from "next";
import { WorkPage } from "@/components/design/Work";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Our work: websites and campaigns we've built",
  description: "Websites, online stores and marketing Diziket has delivered for businesses in India, the UAE and the UK.",
  alternates: { canonical: "/portfolio" },
};

export default function Page() {
  return (
    <PageShell cta={false}>
      <WorkPage />
    </PageShell>
  );
}
