import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Consent } from "@/components/consent";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MobileContactBar } from "@/components/home-parts";
import { JsonLd } from "@/components/ui";
import { business, indexingAllowed, siteUrl } from "@/lib/site";
import "./globals.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const sans = Source_Sans_3({ subsets: ["latin"], variable: "--font-source", display: "swap" });

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: "SS Works | Sridhar Sattiraju, Mutual Fund Distributor", template: "%s | SS Works" },
    description: "SS Works, Hyderabad: mutual fund distribution, practical support and investor education with Sridhar Sattiraju, ARN 284175.",
    robots: indexingAllowed() ? { index: true, follow: true } : { index: false, follow: false },
    icons: { icon: "/brand/mark.svg" },
  };
}
export const viewport: Viewport = { themeColor: "#000080" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const url = siteUrl();
  const address = { "@type": "PostalAddress", streetAddress: business.address.street, addressLocality: business.address.city,
    postalCode: business.address.postalCode, addressRegion: business.address.region, addressCountry: "IN" };
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:px-4 focus:py-3">Skip to main content</a>
        <header><Header /></header>
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer analytics={!!gaId} />
        <MobileContactBar />
        {gaId && <Consent gaId={gaId} />}
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [
          { "@type": "Organization", "@id": `${url}/#org`, name: "SS Works", slogan: business.tagline, url,
            logo: `${url}/brand/ss-works-logo.png`, email: business.email, telephone: business.phone, address },
          { "@type": "Person", "@id": `${url}/#person`, name: business.name, jobTitle: business.designation,
            worksFor: { "@id": `${url}/#org` }, image: `${url}/images/sridhar-square.jpg`, sameAs: [business.linkedin] },
        ] }} />
      </body>
    </html>
  );
}
