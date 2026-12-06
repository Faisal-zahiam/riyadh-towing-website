import type { Metadata, Viewport } from "next";
import "@fontsource/cairo/400.css";
import "@fontsource/cairo/600.css";
import "@fontsource/cairo/700.css";
import "@fontsource/cairo/800.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import RevealInit from "@/components/RevealInit";
import { AREAS, IMAGES, KEYWORDS, OG_IMAGE, SERVICES, SITE } from "@/lib/site";

const title = "سطحة الرياض – لنقل السيارات | سطحة هيدروليك وعادية 0530582759";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: "%s | سطحة الرياض" },
  description: SITE.description,
  keywords: KEYWORDS,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "/",
    siteName: SITE.name,
    title,
    description: SITE.description,
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: IMAGES.hero.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: SITE.description,
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  // Add the token from Google Search Console here (or via env) once the domain is verified.
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0b0b0c",
  width: "device-width",
  initialScale: 1,
};

// Only verified facts: name, phone, website, service area, services. No address, ratings or hours.
const localBusiness = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "AutomotiveBusiness"],
  "@id": `${SITE.url}/#business`,
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phoneIntl,
  image: `${SITE.url}${OG_IMAGE}`,
  areaServed: [
    { "@type": "City", name: "الرياض", containedInPlace: { "@type": "Country", name: "المملكة العربية السعودية" } },
    ...AREAS.map((a) => ({ "@type": "Place", name: a.name })),
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phoneIntl,
    contactType: "customer service",
    areaServed: "SA",
    availableLanguage: ["ar"],
  },
  sameAs: [`https://wa.me/${SITE.waNumber}`],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "خدمات نقل السيارات",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.desc, areaServed: "الرياض" },
    })),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
        <RevealInit />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:right-2 focus:z-[100] focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:font-bold"
        >
          تخطَّ إلى المحتوى
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
