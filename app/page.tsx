import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";
import {
  APK_DOWNLOAD_URL,
  BETA_VERSION,
  DISCORD_INVITE_URL,
  RELEASES_PAGE_URL,
} from "@/lib/site-config";

const INSTALL_STEPS = [
  {
    numeral: "01",
    title: "Download the APK",
    body: "Save qtie-beta.apk directly onto your Android device from GitHub Releases.",
  },
  {
    numeral: "02",
    title: 'Allow "from this source"',
    body: 'Open the file from notifications or Files. Tap Settings when Android prompts and enable "Allow from this source".',
  },
  {
    numeral: "03",
    title: "Sign in with Discord",
    body: "Complete installation, authenticate with Discord, sync Steam or IGDB mains, and unlock your Founding Q-tie badge.",
  },
] as const;

const FEATURES = [
  {
    numeral: "I",
    label: "Game Identity",
    title: "Verified Steam Library & IGDB Game Cards",
    description:
      "Import your public Steam playtime automatically or curate your top three mains from IGDB so matches see the titles you truly queue.",
  },
  {
    numeral: "II",
    label: "Opening Notes",
    title: 'Custom "Boop (⚡)" Icebreakers',
    description:
      'Skip generic openers. Attach a 160-character note or game prompt to a Boop to pin your profile directly to the top of their queue.',
  },
  {
    numeral: "III",
    label: "Compatibility",
    title: "Match by Vibe, Mic & Play Schedule",
    description:
      "Filter for cozy co-op or competitive ranked energy, voice-chat comfort, intent (Player 2 or Duo), and late-night or weekend sessions.",
  },
  {
    numeral: "IV",
    label: "Instant Lobby",
    title: "Realtime Chat & 1-Tap Discord Copy",
    description:
      "Move seamlessly from mutual match into live messaging with built-in lobby icebreakers and one-tap Discord handle copying.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[#FAF7F4] text-[#18151C]">
      <SiteHeader />

      <main className="w-full flex-1">
        {/* Full-Width Split Editorial Hero */}
        <section className="grid w-full grid-cols-1 border-b border-[#E5DDD7] lg:grid-cols-12">
          <div className="flex flex-col justify-between px-6 py-14 sm:px-10 sm:py-20 lg:col-span-7 lg:px-14 lg:py-24">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6B6472]">
                Founding Beta — Android v{BETA_VERSION}
              </p>

              <h1 className="qtie-hero-title mt-6 font-medium text-[#18151C]">
                Find your Player 2{" "}
                <span className="italic text-[#D44D7A]">or Co-op Duo</span>{" "}
                by the games you actually play.
              </h1>

              <p className="qtie-pretty mt-6 max-w-xl text-base leading-7 text-[#6B6472] sm:text-lg">
                Thoughtful matching built around shared Steam hours, voice-chat
                comfort, vibe, and real play schedules—for cozy campaigns,
                ranked duos, and dating without the noise.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={APK_DOWNLOAD_URL}
                  className="qtie-btn inline-flex min-h-14 items-center justify-center gap-3 bg-[#18151C] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF7F4] hover:bg-[#2E2936]"
                >
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  <span>Download Android Beta (.apk)</span>
                </a>

                <a
                  href={DISCORD_INVITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="qtie-btn inline-flex min-h-14 items-center justify-center gap-2 border border-[#18151C]/25 bg-transparent px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#18151C] hover:border-[#18151C] hover:bg-white"
                >
                  <span>Join Q-tie Discord</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-12 border-t border-[#E5DDD7] pt-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#6B6472]">
                18+ Only &nbsp;·&nbsp; Discord OAuth &nbsp;·&nbsp; Permanent
                Founding Q-tie Status
              </p>
            </div>
          </div>

          {/* Right Lookbook Studio Panel */}
          <div className="flex flex-col justify-between border-t border-[#E5DDD7] bg-[#F3ECE8] px-6 py-14 sm:px-10 lg:col-span-5 lg:border-t-0 lg:border-l lg:px-14 lg:py-20">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B6472]">
              <span>Edition 01</span>
              <span>Co-op &amp; Player 2</span>
            </div>

            <div className="my-12 flex flex-col items-center text-center">
              <div className="rounded-full bg-[#EFECF3] p-3 shadow-[0_24px_60px_rgba(24,21,28,0.08)]">
                <Image
                  src="/icon.png"
                  alt="Q-tie emblem"
                  width={180}
                  height={180}
                  className="h-36 w-36 rounded-full sm:h-44 sm:w-44"
                  priority
                />
              </div>
              <p className="qtie-serif mt-7 text-2xl italic text-[#18151C] sm:text-3xl">
                Stop solo-queuing.
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#6B6472]">
                Direct Android Release
              </p>
            </div>

            <dl className="grid grid-cols-3 border-t border-[#DED4CE] pt-5 text-left">
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B6472]">
                  Games
                </dt>
                <dd className="qtie-serif mt-0.5 text-lg font-medium text-[#18151C]">
                  Steam &amp; IGDB
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B6472]">
                  Openers
                </dt>
                <dd className="qtie-serif mt-0.5 text-lg font-medium text-[#18151C]">
                  Boop Notes
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6B6472]">
                  Access
                </dt>
                <dd className="qtie-serif mt-0.5 text-lg font-medium text-[#18151C]">
                  Android APK
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Full-Width 3-Column Android Install Strip */}
        <section id="install" aria-labelledby="install-heading" className="w-full">
          <div className="flex flex-col justify-between gap-3 border-b border-[#E5DDD7] bg-white px-6 py-8 sm:flex-row sm:items-end sm:px-10 lg:px-14">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B6472]">
                Installation Guide
              </p>
              <h2
                id="install-heading"
                className="qtie-serif mt-1 text-3xl font-medium text-[#18151C] sm:text-4xl"
              >
                Three steps to enter the queue
              </h2>
            </div>

            <a
              href={RELEASES_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#18151C] underline decoration-[#D4C9C1] underline-offset-4 transition hover:opacity-65"
            >
              <span>Changelog &amp; SHA-256 Releases</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid w-full grid-cols-1 divide-y divide-[#E5DDD7] border-b border-[#E5DDD7] bg-[#FAF7F4] md:grid-cols-3 md:divide-y-0 md:divide-x">
            {INSTALL_STEPS.map((item) => (
              <div
                key={item.numeral}
                className="px-6 py-10 sm:px-10 sm:py-12 lg:px-14"
              >
                <span className="qtie-serif text-3xl italic text-[#D44D7A]">
                  {item.numeral}
                </span>
                <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#18151C]">
                  {item.title}
                </h3>
                <p className="qtie-pretty mt-2 text-sm leading-6 text-[#6B6472]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          <details className="qtie-details border-b border-[#E5DDD7] bg-white px-6 py-4 text-sm text-[#6B6472] sm:px-10 lg:px-14">
            <summary className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#18151C]">
              <span>
                About the Android sideload prompt &amp; SHA-256 verification
              </span>
              <ChevronDown
                className="qtie-chevron h-4 w-4 shrink-0 text-[#6B6472]"
                aria-hidden="true"
              />
            </summary>
            <div className="mt-3 max-w-3xl space-y-2 border-t border-[#E5DDD7] pt-3 text-sm leading-6 text-[#6B6472]">
              <p className="qtie-pretty">
                Because the founding beta ships directly ahead of Play Store
                distribution, Android displays a one-time prompt before
                installing an APK from outside Google Play.
              </p>
              <p className="qtie-pretty">
                Every binary uploaded to{" "}
                <a
                  href={RELEASES_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#18151C] underline decoration-[#D4C9C1] underline-offset-4 hover:opacity-70"
                >
                  GitHub Releases
                </a>{" "}
                includes its SHA-256 checksum so you can verify the exact file
                integrity anytime.
              </p>
            </div>
          </details>
        </section>

        {/* Full-Width 2x2 Architectural Features Grid */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="w-full"
        >
          <div className="border-b border-[#E5DDD7] bg-[#FAF7F4] px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B6472]">
              Product Architecture
            </p>
            <h2
              id="features-heading"
              className="qtie-serif mt-1 text-3xl font-medium text-[#18151C] sm:text-4xl"
            >
              Built with intention for players who care about chemistry
            </h2>
          </div>

          <div className="grid w-full grid-cols-1 border-b border-[#E5DDD7] bg-white md:grid-cols-2">
            {FEATURES.map((feature, index) => {
              const isRightCol = index % 2 === 1;
              const isBottomRow = index >= 2;
              return (
                <article
                  key={feature.title}
                  className={`px-6 py-10 sm:px-10 sm:py-12 lg:px-14 ${
                    isRightCol ? "md:border-l md:border-[#E5DDD7]" : ""
                  } ${isBottomRow ? "border-t border-[#E5DDD7]" : index > 0 ? "border-t border-[#E5DDD7] md:border-t-0" : ""}`}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B6472]">
                    <span>{feature.label}</span>
                    <span className="qtie-serif text-base italic text-[#18151C]">
                      {feature.numeral}
                    </span>
                  </div>
                  <h3 className="qtie-serif mt-4 text-2xl font-medium text-[#18151C] sm:text-[28px]">
                    {feature.title}
                  </h3>
                  <p className="qtie-pretty mt-3 max-w-lg text-sm leading-6 text-[#6B6472]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Full-Width Split Waitlist Band */}
        <section
          id="waitlist"
          className="grid w-full grid-cols-1 lg:grid-cols-12"
        >
          <div className="flex flex-col justify-center bg-[#F3ECE8] px-6 py-14 sm:px-10 lg:col-span-5 lg:px-14 lg:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6B6472]">
              iOS TestFlight &amp; PC Browser
            </p>
            <h2 className="qtie-serif mt-3 text-3xl font-medium leading-tight text-[#18151C] sm:text-4xl">
              Not on Android? Reserve your{" "}
              <span className="italic text-[#D44D7A]">next-wave</span> invite.
            </h2>
            <p className="qtie-pretty mt-4 max-w-md text-sm leading-6 text-[#6B6472]">
              Join the waitlist for early iOS TestFlight access and browser
              support. No newsletters—only your invite when doors open.
            </p>
          </div>

          <div className="flex items-center bg-white px-6 py-14 sm:px-10 lg:col-span-7 lg:border-l lg:border-[#E5DDD7] lg:px-14 lg:py-20">
            <WaitlistForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
