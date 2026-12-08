import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { QuoteProvider } from "@/context/QuoteContext";
import { SiteDataProvider } from "@/context/SiteDataContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteDrawer from "@/components/QuoteDrawer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default:
      "August Industries | ISO 9001:2015 Strut Fittings, Fasteners & Clamps",
    template: "%s | August Industries Pvt. Ltd.",
  },
  description:
    "ISO 9001:2015 Certified Manufacturers & Exporters of Strut Fittings, Channel Nuts, Cantilever Arms, Fasteners & Pipe Clamps since 1998 in Ludhiana, India. HDG, BZP & SS316.",
  keywords: [
    "August Industries",
    "Strut Fittings Manufacturer India",
    "Channel Nuts Supplier Ludhiana",
    "Cantilever Arms HDG",
    "Beam Clamps Exporter",
    "Strut Channel Accessories",
    "Fasteners and Fixings India",
  ],
  openGraph: {
    title: "August Industries | ISO 9001:2015 Strut Fittings, Fasteners & Clamps",
    description:
      "Precision Strut Fittings, Channel Nuts, Cantilever Arms, Fasteners & Clamps since 1998. Business Beyond Boundaries.",
    type: "website",
    locale: "en_IN",
    siteName: "August Industries Pvt. Ltd.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "August Industries Pvt. Ltd.",
    url: "https://augustindustry.com",
    telephone: "+91-9872727373",
    email: "Rajeevnanchahal@gmail.com",
    foundingDate: "1998",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Village Gaunspur, P.O. Noorpur Bet, Humbran",
      addressLocality: "Ludhiana",
      addressRegion: "Punjab",
      postalCode: "141110",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <SiteDataProvider>
          <QuoteProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <QuoteDrawer />
          </QuoteProvider>
        </SiteDataProvider>
      </body>
    </html>
  );
}
