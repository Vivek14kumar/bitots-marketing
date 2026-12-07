import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileCTABar from "@/components/layout/MobileCTABar";
import MotionProvider from "@/components/motion/MotionProvider";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/siteConfig";
import WhatsAppButton from "@/components/booking/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.productName} — ABDM-Ready Hospital Management Software in India`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.productName,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  category: "Healthcare Software",
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport = {
  themeColor: "#01002A",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.legalName,
  alternateName: siteConfig.name,
  url: siteConfig.url,
  logo: {
    "@type": "ImageObject",
    url: `${siteConfig.url}${siteConfig.logo.src}`,
    width: siteConfig.logo.width,
    height: siteConfig.logo.height,
  },
  email: siteConfig.email,
  telephone: siteConfig.phones.map((p) => p.e164),
  areaServed: siteConfig.regions.map((r) => ({
    "@type": r.schemaType,
    name: r.schemaName,
  })),
  contactPoint: siteConfig.phones.map((p) => ({
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: p.e164,
    email: siteConfig.email,
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  })),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950 focus:shadow-lg"
        >
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd} />
        <MotionProvider>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
            <WhatsAppButton/>
          </main>
          <Footer />
          <MobileCTABar />
        </MotionProvider>
      </body>
    </html>
  );
}
