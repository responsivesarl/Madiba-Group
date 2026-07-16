import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "react-hot-toast";

// ─── Site metadata ─────────────────────────────────────────────────────────────

const SITE_URL = "https://madiba-group.com";
const OG_IMAGE = "/og-image.jpg";
const DESCRIPTION =
  "Entreprise camerounaise de promotion immobilière basée à Douala. Projets résidentiels, terrains viabilisés, génie civil et conseil immobilier.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Madiba Group SARL — Promotion Immobilière à Douala",
    template: "%s | Madiba Group",
  },
  description: DESCRIPTION,
  keywords: [
    "immobilier Douala",
    "promotion immobilière Cameroun",
    "terrain Douala",
    "appartement Douala",
    "Madiba Group SARL",
    "construction Cameroun",
    "lotissement Douala",
    "investissement immobilier Cameroun",
  ],
  authors: [{ name: "Madiba Group SARL", url: SITE_URL }],
  creator: "Madiba Group SARL",
  publisher: "Madiba Group SARL",
  openGraph: {
    type: "website",
    locale: "fr_CM",
    url: SITE_URL,
    siteName: "Madiba Group SARL",
    title: "Madiba Group SARL — Promotion Immobilière à Douala",
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Madiba Group SARL — Promotion Immobilière à Douala, Cameroun",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Madiba Group SARL — Promotion Immobilière à Douala",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: { url: "/icon.png", type: "image/png" },
    shortcut: "/icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

// ─── Schema.org JSON-LD ────────────────────────────────────────────────────────

const LD_JSON = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Madiba Group SARL",
  description: DESCRIPTION,
  url: SITE_URL,
  telephone: "+237650606478",
  email: "contact@madiba-group.com",
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}${OG_IMAGE}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rue des Écoles, Sable Bonamoussadi",
    addressLocality: "Douala",
    addressRegion: "Littoral",
    addressCountry: "CM",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 4.0851,
    longitude: 9.7347,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
  areaServed: {
    "@type": "City",
    name: "Douala",
    "@id": "https://www.wikidata.org/wiki/Q3036",
  },
  priceRange: "FCFA FCFA FCFA",
});

// ─── Root layout ──────────────────────────────────────────────────────────────

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="fr">
      <body className="antialiased">
        {children}

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: { fontFamily: "Inter, sans-serif", fontSize: "14px" },
          }}
        />

        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: LD_JSON }}
        />

        {/* Google Analytics — only loads when GA_ID is set */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
