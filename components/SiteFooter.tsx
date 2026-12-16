import Link from "next/link";

import {
  BETA_VERSION,
  CONTACT_EMAIL,
  DISCORD_INVITE_URL,
  RELEASES_PAGE_URL,
} from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[#E5DDD7] bg-[#FAF7F4]">
      <div className="flex w-full flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <div>
          <p className="qtie-serif text-lg font-semibold tracking-[0.08em] text-[#18151C]">
            Q-TIE{" "}
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#6B6472]">
              — v{BETA_VERSION}
            </span>
          </p>
          <p className="mt-1 text-xs text-[#6B6472]">
            Inquiries &amp; privacy:{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline decoration-[#D4C9C1] underline-offset-4 transition hover:text-[#18151C]"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6B6472]"
        >
          <Link href="/privacy" className="transition hover:text-[#18151C]">
            Privacy
          </Link>
          <Link href="/terms" className="transition hover:text-[#18151C]">
            Terms
          </Link>
          <a
            href={DISCORD_INVITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#18151C]"
          >
            Discord
          </a>
          <a
            href={RELEASES_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#18151C]"
          >
            Releases
          </a>
        </nav>
      </div>
    </footer>
  );
}
