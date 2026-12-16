import Image from "next/image";
import Link from "next/link";

import { BETA_VERSION, DISCORD_INVITE_URL } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DDD7] bg-[#FAF7F4]/90 backdrop-blur-md">
      <div className="flex w-full items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/icon.png"
            alt="Q-tie logo"
            width={34}
            height={34}
            className="h-8 w-8 rounded-full border border-[#E5DDD7]"
            priority
          />
          <span className="qtie-serif text-2xl font-semibold tracking-[0.06em] text-[#18151C]">
            Q-TIE
          </span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-[#6B6472] sm:inline">
            / {BETA_VERSION}
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#18151C] sm:gap-8"
        >
          <Link
            href="/#install"
            className="hidden transition-opacity hover:opacity-60 md:inline"
          >
            Install
          </Link>
          <Link
            href="/#features"
            className="hidden transition-opacity hover:opacity-60 md:inline"
          >
            Features
          </Link>
          <Link
            href="/#waitlist"
            className="transition-opacity hover:opacity-60"
          >
            Waitlist
          </Link>
          <a
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[#18151C] pb-0.5 transition-opacity hover:opacity-60"
          >
            Discord
          </a>
        </nav>
      </div>
    </header>
  );
}
