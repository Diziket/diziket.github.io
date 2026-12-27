import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PageShell } from "@/components/PageShell";
import { contact, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description: "Work with Diziket: a remote team of marketers, designers and engineers. No open positions right now, but we're always happy to hear from good people.",
  alternates: { canonical: "/careers" },
};

// The roles we usually hire for (from the old careers page). All remote, India, full time.
const ROLES = [
  "Digital Marketing Manager",
  "SEO Executive",
  "Social Media Manager",
  "Web Developer",
  "UX/UI Designer",
  "Graphic Designer",
  "Email Marketing Specialist",
  "Digital Analytics Specialist",
  "Client Account Manager",
  "Social Media Intern",
];

const apply = `mailto:${site.email}?subject=${encodeURIComponent("Careers: ")}`;

export default function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Careers"
        title="No open positions right now."
        lead="We’re a remote team with a passion for marketing and technology. We keep the work creative, fast-paced and supportive, and we’re always glad to hear from good people."
      />
      <section className="bg-white">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-6 pb-[clamp(56px,9vw,140px)]">
          <div className="flex flex-col gap-5">
            <h2 className="m-0 font-display text-[clamp(26px,3vw,36px)] font-semibold tracking-[-0.03em]">Roles we usually hire for</h2>
            <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {ROLES.map((r) => (
                <li key={r} className="flex flex-col gap-1 rounded-2xl border border-line bg-[#f7f8fb] px-5 py-4">
                  <span className="text-[16px] font-semibold text-ink">{r}</span>
                  <span className="text-[14px] text-muted">Remote · India · Full time</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col items-start gap-4 rounded-3xl bg-ink p-7 text-white sm:p-9">
            <h2 className="m-0 font-display text-[clamp(24px,2.6vw,32px)] font-semibold tracking-[-0.03em]">Want to be first in line?</h2>
            <p className="m-0 max-w-[560px] text-[16px] leading-relaxed text-white/75">
              Email your CV and portfolio (PDF, JPG, PNG or DOC) with the role in the subject line. We reply within a few working days, {contact.hours}.
            </p>
            <a href={apply} className="rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-ink">
              Email {site.email}
            </a>
            <p className="m-0 text-[13px] text-white/60">
              We never offer jobs or paid tasks over Telegram or chat. If someone does, it isn’t us. <Link href="/contact" className="text-white underline">Check with us</Link>.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
