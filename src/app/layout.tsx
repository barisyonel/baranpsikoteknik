import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Topbar } from "@/components/layout/Topbar";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema, organizationSchema } from "@/components/seo/schemas";
import { siteConfig } from "@/config/site";
import { business } from "@/data/business";
import { buildMetadata } from "@/lib/seo";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...buildMetadata({
    title: siteConfig.shortName,
    description: siteConfig.description,
    path: "/",
  }),
  keywords: [
    "Tarsus psikoteknik",
    "Tarsus psikoteknik merkezi",
    "Tarsus psikoteknik belgesi",
    "Mersin psikoteknik",
    "Mersin psikoteknik değerlendirme merkezi",
    "Baran Psikoteknik",
    "Tarsus psikoteknik randevu",
    "Psikoteknik değerlendirme",
    "Psikoteknik raporu",
  ],
  authors: [{ name: business.shortName }],
  creator: business.shortName,
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: business.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#0C1E45",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={archivo.variable}>
      <body className="pb-mobile-bar antialiased">
        <JsonLd data={[organizationSchema(), localBusinessSchema()]} />
        <Topbar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
