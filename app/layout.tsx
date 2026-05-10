import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://advsantoshsingh.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Adv. Santosh Singh — Advocate, Bombay City Civil Court, Mumbai",
    template: "%s · Adv. Santosh Singh",
  },
  description:
    "Adv. Santosh Singh is a senior advocate with 25+ years of experience at the Bombay City Civil Court and District Courts, Mumbai. Civil litigation, property disputes, family law, criminal defence, NI Act and commercial disputes. Associated with M.V. Kini & Co.",
  keywords: [
    "Adv Santosh Singh",
    "Advocate Santosh Singh Mumbai",
    "Santosh Singh advocate",
    "Bombay City Civil Court advocate",
    "District Court advocate Mumbai",
    "civil litigation lawyer Mumbai",
    "property dispute lawyer Mumbai",
    "criminal defence lawyer Mumbai",
    "family court lawyer Mumbai",
    "cheque bounce lawyer Mumbai",
    "NI Act lawyer Mumbai",
    "commercial dispute advocate Mumbai",
    "M.V. Kini & Co",
  ],
  authors: [{ name: "Adv. Santosh Singh" }],
  creator: "Adv. Santosh Singh",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Adv. Santosh Singh — Advocate, Bombay City Civil Court, Mumbai",
    description:
      "25+ years of trusted legal practice. Civil, property, family, criminal, NI Act and commercial dispute matters at the Bombay City Civil Court & District Courts, Mumbai.",
    url: SITE_URL,
    siteName: "Adv. Santosh Singh",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/photo.png",
        width: 1200,
        height: 630,
        alt: "Adv. Santosh Singh — Advocate, Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adv. Santosh Singh — Advocate, Mumbai",
    description:
      "25+ years of trusted legal practice at the Bombay City Civil Court & District Courts, Mumbai.",
    images: ["/photo.png"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": `${SITE_URL}/#legalservice`,
      name: "Adv. Santosh Singh — Advocate",
      url: SITE_URL,
      image: `${SITE_URL}/photo.png`,
      telephone: "+91-93253-92211",
      email: "santoshs_1975@yahoo.com",
      priceRange: "₹₹",
      areaServed: { "@type": "City", name: "Mumbai" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Bombay City Civil Court, Kala Ghoda, Fort",
        addressLocality: "Mumbai",
        postalCode: "400032",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "10:00",
          closes: "18:00",
        },
      ],
      sameAs: ["https://www.linkedin.com/in/santosh-singh-8450b521/"],
      provider: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Adv. Santosh Singh",
      jobTitle: "Advocate",
      image: `${SITE_URL}/photo.png`,
      url: SITE_URL,
      worksFor: { "@type": "Organization", name: "M.V. Kini & Co." },
      memberOf: { "@type": "Organization", name: "Bar Council of Maharashtra & Goa" },
      knowsLanguage: ["en", "hi", "mr"],
      sameAs: ["https://www.linkedin.com/in/santosh-singh-8450b521/"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="grain">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
