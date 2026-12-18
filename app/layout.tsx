import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieBanner from "@/components/CookieBanner";
import Providers from "@/components/Providers";
import CopyCodeButtons from "@/components/CopyCodeButtons";
import { SITE_URL } from "@/lib/blog";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VNR.IAsolutions · Software a medida",
    template: "%s | VNR.IAsolutions",
  },
  description:
    "Desarrollo de software a medida, automatizaciones y soluciones de inteligencia artificial para autónomos y empresas.",
  keywords: ["software a medida", "automatización", "IA", "inteligencia artificial", "prompts", "tutoriales IA", "herramientas IA"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "VNR.IAsolutions · Software a medida",
    description: "Software a medida y automatizaciones con IA para facilitar el trabajo diario.",
    type: "website",
    locale: "es_ES",
    url: SITE_URL,
    siteName: "VNR.IAsolutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "VNR.IAsolutions",
    description: "Software a medida y automatizaciones con IA para facilitar el trabajo diario.",
  },
  robots: { index: true, follow: true },
};

const siteSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VNR.IAsolutions",
    url: SITE_URL,
    email: "VNR.IAsolutions@gmail.com",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "VNR.IAsolutions",
    url: SITE_URL,
    inLanguage: "es-ES",
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }}
        />
      </head>
      <body className="antialiased bg-white text-slate-900">
        <Providers>
          <Navbar />
          <main className="pt-14 sm:pt-16">
            {children}
          </main>
          <Footer />
          <CookieBanner />
          <CopyCodeButtons />
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
