import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteInfo, locations } from "@/data/siteData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://www.jrsllc.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Jupiter Research Services | Global Clinical Trial Supply & Pharmaceutical Services",
    template: "%s | Jupiter Research Services",
  },
  description:
    "Jupiter Research Services is a trusted global partner for clinical-trial supply and pharmaceutical services — comparator sourcing, ancillary supply, labeling, secondary packaging, storage and distribution.",
  keywords: [
    "comparator sourcing",
    "clinical trial supply",
    "clinical trial ancillary supply",
    "clinical trial labeling",
    "secondary packaging",
    "storage and distribution",
    "placebo manufacturing",
    "global market access",
    "GDP compliant",
    "Jupiter Research Services",
  ],
  authors: [{ name: siteInfo.name }],
  openGraph: {
    title:
      "Jupiter Research Services | Global Clinical Trial Supply & Pharmaceutical Services",
    description:
      "A trusted, regulatory-compliant partner for clinical-to-commercial supply — comparator sourcing, ancillary supply, packaging, labeling, storage and distribution.",
    siteName: siteInfo.name,
    url: siteUrl,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Jupiter Research Services — Delivering Solutions, Not Just Drugs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Jupiter Research Services | Clinical Trial Supply & Pharmaceutical Services",
    description:
      "A trusted global partner for clinical-trial supply and pharmaceutical services.",
    images: ["/og-image.svg"],
  },
  alternates: {
    canonical: siteUrl,
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteInfo.name,
  description:
    "A trusted global partner for clinical-trial supply and pharmaceutical services, from comparator sourcing to storage and distribution.",
  url: siteUrl,
  email: siteInfo.email,
  telephone: `+${siteInfo.phoneHref}`,
  slogan: siteInfo.tagline,
  areaServed: "Worldwide",
  knowsAbout: [
    "Comparator Sourcing",
    "Clinical Trial Ancillary Supply",
    "Clinical Trial Labeling",
    "Secondary Packaging",
    "Storage & Distribution",
    "Clinical Supply Strategy Consultation",
    "Clinical Project Management",
    "Placebo Manufacturing",
    "Global Market Access",
  ],
  address: locations.map((loc) => ({
    "@type": "PostalAddress",
    streetAddress: loc.lines[0],
    addressLocality: loc.lines[1],
    addressRegion: loc.region,
  })),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:text-mist"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
