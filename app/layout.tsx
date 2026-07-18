import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { getSettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd, personJsonLd, professionalServiceJsonLd } from "@/lib/seo/jsonld";
import SiteNav from "@/components/layout/SiteNav";
import SiteFooter from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  ...buildMetadata({ path: "/" }),
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://jacobgaehring.com"),
};

export const viewport: Viewport = {
  themeColor: "#F5F4F0",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = getSettings();
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <JsonLd data={[personJsonLd(settings), professionalServiceJsonLd(settings)]} />
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
