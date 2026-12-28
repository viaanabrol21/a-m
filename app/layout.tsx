import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.shortName} Pathankot — ${site.name}`,
  description: `${site.name}, Pathankot. ${site.approval}, affiliated to ${site.affiliation}. BBA, MBA, BCA, MCA, B.Com, M.Com, B.Sc IT, hotel management and allied health programmes. Admissions open for ${site.session}.`,
  openGraph: {
    title: `${site.shortName} Pathankot — Admissions ${site.session} open`,
    description: `Management, Computing, Commerce, Hospitality and Design programmes in Pathankot, Punjab.`,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = { themeColor: "#4a0c1c", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollegeOrUniversity",
  name: site.name,
  alternateName: site.shortName,
  foundingDate: String(site.established),
  telephone: site.phones[0],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Opp. Canada Palace, Jalandhar–Dalhousie Bypass Road",
    addressLocality: "Pathankot",
    addressRegion: "Punjab",
    postalCode: "145001",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="grain">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
