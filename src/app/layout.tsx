import type { Metadata } from "next";
import { Manrope, IBM_Plex_Mono, DM_Serif_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import PressFeedback from "@/components/PressFeedback";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  preload: false,
  variable: "--font-plex-mono",
});
const serif = DM_Serif_Display({
  weight: "400",
  preload: false,
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Franzet | Automatización y software para pymes en Mérida",
    template: "%s | Franzet",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: site.name,
    title: "Franzet | Estudio independiente de tecnología",
    description: site.description,
  },
  twitter: { card: "summary_large_image", creator: "@RobeertoFZ" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <a href="#contenido" className="rf-skip-link">
          Saltar al contenido
        </a>
        <div className="rf-site">
          <SiteHeader />
          <main id="contenido" tabIndex={-1}>{children}</main>
          <SiteFooter />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: site.name,
              url: site.url,
              description: site.description,
              areaServed: "México",
              location: { "@type": "Place", name: "Mérida, Yucatán, México" },
              founder: {
                "@type": "Person",
                name: site.founder,
                jobTitle: "Ingeniero de software y líder técnico",
                sameAs: ["https://www.linkedin.com/in/robertofz/", "https://github.com/RobertoFZ"],
              },
            }),
          }}
        />
        <PressFeedback />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
