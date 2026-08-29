import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { company } from "@/lib/site";
import { Header, Preloader, Cursor } from "@/components/chrome";
import { Footer } from "@/components/footer";
import { Assistant } from "@/components/assistant";
import { SmoothScroll, ScrollProgress } from "@/components/motion";
import { JsonLd, LocalBusinessSchema, WebSiteSchema } from "@/components/schema";

const display = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: {
    default: "CONSTREX (Pvt.) Ltd — Luxury Construction, Architecture & Engineering in Pakistan",
    template: "%s | CONSTREX (Pvt.) Ltd",
  },
  description:
    "CONSTREX (Pvt.) Ltd is a design-led construction house in Islamabad delivering architecture, structural engineering, gray structure, turnkey construction, interiors and MEP for Pakistan's most considered buildings.",
  keywords: [
    "construction company Pakistan",
    "architecture company Pakistan",
    "gray structure Pakistan",
    "luxury villas Pakistan",
    "commercial construction Pakistan",
    "interior design Pakistan",
    "exterior design Pakistan",
    "turnkey construction Pakistan",
    "construction consultancy Pakistan",
    "BOQ services Pakistan",
    "cost estimation Pakistan",
    "construction company Islamabad",
  ],
  authors: [{ name: company.legalName }],
  creator: company.legalName,
  publisher: company.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: company.siteUrl,
    siteName: company.legalName,
    title: "CONSTREX (Pvt.) Ltd — Architecture. Engineering. Construction.",
    description:
      "Luxury construction, architecture, gray structure and turnkey development in Pakistan. Drawing-led. Measured. Accountable.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CONSTREX (Pvt.) Ltd — Architecture. Engineering. Construction.",
    description:
      "Luxury construction, architecture and turnkey development in Pakistan. Drawing-led. Measured. Accountable.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "Construction",
  formatDetection: { telephone: true, email: true, address: true },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f2ed" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0c" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-PK" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: company.legalName,
            url: company.siteUrl,
            logo: `${company.siteUrl}/icon.svg`,
            contactPoint: {
              "@type": "ContactPoint",
              telephone: company.phone,
              contactType: "sales",
              areaServed: "PK",
              availableLanguage: ["en", "ur"],
            },
          }}
        />
      </head>
      <body className="relative min-h-svh antialiased">
        <Preloader />
        <Cursor />
        <SmoothScroll>
          <ScrollProgress />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <Assistant />
        </SmoothScroll>
        <LocalBusinessSchema />
        <WebSiteSchema />
      </body>
    </html>
  );
}
