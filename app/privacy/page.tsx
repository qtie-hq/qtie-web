import type { Metadata } from "next";
import Link from "next/link";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Q-tie collects, uses, and deletes your Discord, Steam, photo, and notification data.",
};

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[#6B6472]">
            Effective for Q-tie Beta • Last updated December 2026
          </p>

          <div className="mt-10 space-y-8 border-t border-[#E5DDD7] pt-8 text-sm leading-7 text-[#6B6472] sm:text-base">
            <section>
              <h2 className="qtie-serif text-2xl font-medium text-[#18151C]">
                1. Information We Collect
              </h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-[#18151C]">
                    Discord OAuth Account Data:
                  </strong>{" "}
                  When you sign in with Discord, we receive your Discord user
                  ID, username, display name, avatar URL, and email address from
                  Discord so we can create your Q-tie account and let matches
                  connect with you.
                </li>
                <li>
                  <strong className="text-[#1E182B]">
                    Profile &amp; Gaming Preferences:
                  </strong>{" "}
                  Information you enter during onboarding or profile editing,
                  such as display name, date of birth (used to verify 18+
                  eligibility), city, intent, play schedule, mic preference, vibe
                  level, and prompt answers.
                </li>
                <li>
                  <strong className="text-[#18151C]">
                    Optional Steam Library Sync:
                  </strong>{" "}
                  If you choose to link your Steam profile, we query only your
                  publicly visible Steam ID and top played games via the Steam
                  Web API. You can remove or skip Steam anytime.
                </li>
                <li>
                  <strong className="text-[#18151C]">
                    Uploaded Photos &amp; Chat Messages:
                  </strong>{" "}
                  Photos you upload to your Gamer Card and messages or Boop
                  notes you send to other players.
                </li>
                <li>
                  <strong className="text-[#18151C]">
                    Push Notification Tokens:
                  </strong>{" "}
                  If you opt into notifications, we store your Expo push token
                  solely to send match, Boop, and message alerts.
                </li>
                <li>
                  <strong className="text-[#18151C]">Waitlist Signups:</strong>{" "}
                  If you submit the web waitlist form, we store your email
                  address, chosen platform, and optional Discord handle to send
                  beta invites.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="qtie-serif text-2xl font-medium text-[#18151C]">
                2. How We Host &amp; Protect Your Data
              </h2>
              <p className="qtie-pretty mt-3">
                Q-tie stores account profiles, swipes, matches, messages, and
                uploaded photos on Supabase infrastructure with Row Level
                Security (RLS) policies restricting access so private messages,
                blocks, reports, and waitlist signups are protected from
                unauthorized reads. We never sell your personal data or waitlist
                emails to third parties.
              </p>
            </section>

            <section>
              <h2 className="qtie-serif text-2xl font-medium text-[#18151C]">
                3. Visibility Controls &amp; Account Deletion
              </h2>
              <p className="qtie-pretty mt-3">
                You can pause your visibility in the Discover queue anytime
                inside{" "}
                <strong className="text-[#18151C]">
                  Profile → Show me in Discover Queue
                </strong>{" "}
                without losing existing matches.
              </p>
              <p className="qtie-pretty mt-3">
                To delete your account and clear your profile, uploaded photos,
                game library, swipes, and matches immediately, open{" "}
                <strong className="text-[#18151C]">
                  Profile → Delete Account
                </strong>{" "}
                inside the Q-tie app. You can also request full data removal by
                emailing{" "}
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
