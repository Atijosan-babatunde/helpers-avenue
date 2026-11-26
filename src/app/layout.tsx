import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/client";
import { site } from "@/content/site";
import { buildSearchIndex } from "@/lib/search-index";
import { JsonLd, organisationLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Supported Living & Complex Care Norfolk | Helpers Avenue", template: `%s | ${site.name}` },
  description:
    "Specialist supported living, complex care, learning disability and autism support, respite and specialist cleaning in Norwich, Watton and Norfolk. CQC rated Good.",
  applicationName: site.name,
  formatDetection: { telephone: true, email: true, address: true },
  icons: { icon: "/brand/logo.png", apple: "/brand/logo.png" },
};

export const viewport: Viewport = { themeColor: "#5140c4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const searchIndex = buildSearchIndex();
  return (
    <html lang="en-GB">
      <body>
        <a href="#main" className="sr-only z-[100] rounded-full bg-gold-400 px-5 py-3 font-bold text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to main content
        </a>
        <Header searchIndex={searchIndex} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <JsonLd data={organisationLd()} />
      </body>
    </html>
  );
}
