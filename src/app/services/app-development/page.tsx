import type { Metadata } from "next";
import { AppsPage } from "@/components/design/Apps";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "App development services",
  description: "Android, iOS and web apps for your business, designed and built by Diziket, from the first screen to the app store.",
  alternates: { canonical: "/services/app-development" },
};

export default function Page() {
  return (
    <PageShell cta={false}>
      <AppsPage />
    </PageShell>
  );
}
