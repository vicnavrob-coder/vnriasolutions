import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: "VNR IA Solutions - Domina la Inteligencia Artificial",
  description: "Aprende a usar ChatGPT y Claude como un profesional. Tutoriales, prompts, tienda de productos digitales y accesorios tech.",
  keywords: "ChatGPT, Claude, IA, inteligencia artificial, prompts, tutoriales, tienda",
  openGraph: {
    title: "VNR IA Solutions",
    description: "Prompts profesionales, cursos y herramientas de IA",
    type: "website",
    locale: "es_ES",
    url: "https://vnriasolutions.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <GoogleAnalytics />
      </head>
      <body className="antialiased bg-white text-slate-900">
        <Navbar />
        <main className="pt-14 sm:pt-16">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
