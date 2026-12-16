import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Community rules, 18+ eligibility, beta software disclaimer, and moderation terms for Q-tie.",
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#FAF7F4] text-[#18151C]">
      <SiteHeader />

      <main className="w-full flex-1 px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
        <div className="max-w-3xl">
          <Link
            href="/"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6B6472] underline decoration-[#D4C9C1] underline-offset-4 hover:text-[#18151C]"
          >
            ← Back to Q-tie
          </Link>

          <h1 className="qtie-serif mt-6 text-4xl font-medium tracking-tight text-[#18151C] sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[#6B6472]">
            Effective for Q-tie Beta • Last updated December 2026
          </p>

          <div className="mt-10 space-y-8 border-t border-[#E5DDD7] pt-8 text-sm leading-7 text-[#6B6472] sm:text-base">
            <section>
              <h2 className="qtie-serif text-2xl font-medium text-[#18151C]">
                1. Strict 18+ Eligibility
              </h2>
              <p className="qtie-pretty mt-3">
                You must be at least{" "}
                <strong className="text-[#18151C]">18 years old</strong> to
                create an account, download, or use Q-tie. Accounts found to
                misrepresent age or belong to minors will be removed
                immediately.
              </p>
            </section>

            <section>
              <h2 className="qtie-serif text-2xl font-medium text-[#18151C]">
                2. Community Conduct &amp; Safety
              </h2>
              <p className="qtie-pretty mt-3">
                Q-tie is built to be welcoming and safe. By using Q-tie, you
                agree not to engage in harassment, hate speech, threats, sexual
                exploitation, doxxing, spam, impersonation, or automated
                scraping. Any player can block, unmatch, or report abusive
                profiles inside the app.
              </p>
            </section>

            <section>
              <h2 className="qtie-serif text-2xl font-medium text-[#18151C]">
                3. Moderation &amp; Enforcement
              </h2>
              <p className="qtie-pretty mt-3">
                We reserve the right to review user reports and suspend or
                terminate accounts, remove uploaded content, or revoke Founding
                Q-tie status if a user violates these Terms or puts community
                safety at risk.
              </p>
            </section>

            <section>
              <h2 className="qtie-serif text-2xl font-medium text-[#18151C]">
                4. Beta Software Disclaimer
              </h2>
              <p className="qtie-pretty mt-3">
                Q-tie is currently provided as pre-release beta software
                (&ldquo;as is&rdquo; and &ldquo;as available&rdquo;). Features,
                quotas, and availability may change or experience interruptions
                during beta testing.
              </p>
            </section>

            <section>
              <h2 className="qtie-serif text-2xl font-medium text-[#18151C]">
                5. Contact
              </h2>
              <p className="qtie-pretty mt-3">
                Questions or safety concerns can be sent to{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-[#18151C] underline decoration-[#D4C9C1] underline-offset-4 hover:opacity-70"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
