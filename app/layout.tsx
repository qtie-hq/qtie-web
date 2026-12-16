import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  themeColor: "#FAF7F4",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Q-tie — Find Your Player 2 or Co-op Duo",
    template: "%s | Q-tie",
  },
  description:
    "Match by the games you actually play, Steam hours, mic preference, and play schedule. Join the Q-tie Android beta and claim your permanent Founding Q-tie badge.",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Q-tie",
    title: "Q-tie — Find Your Player 2 or Co-op Duo",
    description:
      "Stop solo-queuing. Match by verified Steam games, custom Boop notes, vibe, and play schedule on Q-tie.",
    url: SITE_URL,
    images: [
      {
        url: "/icon.png",
        width: 1024,
        height: 1024,
        alt: "Q-tie app icon",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Q-tie — Find Your Player 2 or Co-op Duo",
    description:
      "Match by the games you actually play. Download the Q-tie Android beta (.apk) or join the iOS & Web waitlist.",
    images: ["/icon.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF7F4] text-[#18151C] selection:bg-[#18151C] selection:text-[#FAF7F4]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
