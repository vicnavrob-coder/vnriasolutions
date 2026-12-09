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
    default: "VNR IA Solutions - Domina la Inteligencia Artificial",
    template: "%s | VNR IA Solutions",
  },
  description:
    "Aprende a usar ChatGPT, Claude y las mejores herramientas de IA. Tutoriales y comparativas en español, prompts profesionales y accesorios tech.",
  keywords: ["ChatGPT", "Claude", "IA", "inteligencia artificial", "prompts", "tutoriales IA", "herramientas IA"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "VNR IA Solutions - Domina la Inteligencia Artificial",
    description: "Tutoriales, comparativas y prompts profesionales de IA en español.",
    type: "website",
    locale: "es_ES",
    url: SITE_URL,
    siteName: "VNR IA Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: "VNR IA Solutions",
    description: "Tutoriales, comparativas y prompts profesionales de IA en español.",
  },
  robots: { index: true, follow: true },
};

const siteSchema = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VNR IA Solutions",
    url: SITE_URL,
    email: "VNR.IAsolutions@gmail.com",
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "VNR IA Solutions",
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
