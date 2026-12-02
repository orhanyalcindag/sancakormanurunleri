import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getCategories, getSettings } from "@/lib/store";
import { getIstanbulBusinessStatus } from "@/lib/business-hours";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sancakormanurunleri.com"),
  title: {
    default: "Sancak Orman Ürünleri | Bayrampaşa Kereste, MDF, Plywood ve Ahşap Tedarik",
    template: "%s | Sancak Orman Ürünleri",
  },
  description:
    "İstanbul Bayrampaşa merkezli Sancak Orman Ürünleri: İnşaatlık ve doğramalık kereste, MDF-Lam, suntalam, plywood, OSB, lambri ve deck ürünlerinde hızlı teslimat ve toptan/perakende satış.",
  keywords: [
    "Sancak Orman Ürünleri",
    "Bayrampaşa kereste",
    "İstanbul orman ürünleri",
    "MDF Lam fiyatları",
    "film kaplı plywood",
    "OSB levha Bayrampaşa",
    "lambri ve decking",
  ],
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "https://sancakormanurunleri.com",
    siteName: "Sancak Orman Ürünleri",
    title: "Sancak Orman Ürünleri | Bayrampaşa Kereste & Orman Ürünleri Merkezi",
    description:
      "Kaliteli kereste, MDF-Lam, suntalam, plywood ve OSB çözümlerinde Bayrampaşa'dan hızlı sevkiyat, WhatsApp'tan anında teklif.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSettings();
  const categories = getCategories();
  const initialStatus = getIstanbulBusinessStatus(settings.workingHours);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    name: settings.companyName,
    url: `https://${settings.domain}`,
    telephone: settings.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kartaltepe Mah., 50. Yıl Cd. No:102/A",
      addressLocality: "Bayrampaşa",
      addressRegion: "İstanbul",
      postalCode: "34040",
      addressCountry: "TR",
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
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "13:00",
      },
    ],
    paymentAccepted: "Cash, Credit Card, Debit Card, NFC Contactless",
    priceRange: "₺₺",
  };

  return (
    <html lang="tr" className={`${outfit.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#1E1B18]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader settings={settings} initialStatus={initialStatus} />
        <main className="flex-1">{children}</main>
        <SiteFooter settings={settings} categories={categories} />
        <FloatingWhatsApp whatsappNumber={settings.whatsappNumber} />
      </body>
    </html>
  );
}
