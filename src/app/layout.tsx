import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Caveat } from "next/font/google";
import { profile } from "@/data/content";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  axes: ["opsz", "wdth"],
  display: "swap",
});
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

const title = `${profile.name}, ${profile.role}`;
const description =
  "Product designer from Sri Lanka. Requirements, research, UX and UI, testing, handoff and the marketing that launches the product.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title,
  description,
  openGraph: {
    title,
    description,
    url: profile.site,
    siteName: profile.name,
    images: [{ url: "/akila-2026.jpg", width: 600, height: 600, alt: profile.name }],
    type: "website",
  },
  twitter: { card: "summary", title, description, images: ["/akila-2026.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ebeae6" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.site,
  image: `${profile.site}/akila-2026.jpg`,
  sameAs: [profile.github, profile.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${hand.variable}`}
    >
      <body>
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to work
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
