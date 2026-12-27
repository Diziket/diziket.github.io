import type { Metadata } from "next";
import { CheckPage } from "@/components/design/Check";
import { PageShell } from "@/components/PageShell";
import { VisibilityCheck } from "@/components/VisibilityCheck";
import { enabledPlatformLabels } from "@/lib/check/config";

// The free visibility check. Layout from the design; the card holds the working check.
// The homepage form sends business and city here.

export const metadata: Metadata = {
  title: "Free visibility check: do customers find you on Google and AI?",
  description:
    "See who Google, Google Maps and AI tools like ChatGPT recommend when a new customer in your city searches for what you do. Free, about a minute.",
  alternates: { canonical: "/check" },
};

export default function Page() {
  const platforms = enabledPlatformLabels();
  return (
    <PageShell cta={false}>
      <CheckPage>
        <div className="dz-native flex flex-col gap-5">
          <strong className="text-[17px]">Your report</strong>
          {platforms.length > 0 ? (
            <VisibilityCheck platforms={platforms} prefill />
          ) : (
            <div className="flex flex-col items-start gap-4">
              <p className="m-0 text-dk-text">The automatic check is coming soon. We’ll run it with you on a free call.</p>
              <a href="/contact" className="rounded-full bg-white px-6 py-3.5 font-semibold text-ink hover:text-ink">
                Book a free call
              </a>
            </div>
          )}
        </div>
      </CheckPage>
    </PageShell>
  );
}
