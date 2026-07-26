import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://brisksestimation.com"),
  title: {
    default: "Brisks Estimation",
    template: "%s | Brisks Estimation",
  },
  description:
    "Brisks Estimation provides accurate construction cost estimating, bid preparation, and takeoff services for contractors, developers, and architects nationwide. 5,500+ projects delivered. 96% accuracy.",
  keywords: [
    "construction estimating",
    "cost estimating services",
    "bid preparation",
    "construction takeoff",
    "MEP estimating",
    "drywall takeoff",
    "electrical estimating",
    "plumbing estimating",
    "concrete estimating",
    "construction cost consulting",
    "Brisks Estimation",
  ],
  authors: [{ name: "Brisks Estimation" }],
  creator: "Brisks Estimation",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://brisksestimation.com",
    siteName: "Brisks Estimation",
    title: "Brisks Estimation | Construction Estimating Services",
    description:
      "Professional construction estimating services for contractors, architects, and developers. Residential, commercial & civil projects.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Brisks Estimation - Construction Estimating Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brisks Estimation | Construction Estimating",
    description:
      "Accurate construction cost estimating for contractors and developers nationwide.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "https://brisksestimation.com",
    languages: { "en-US": "https://brisksestimation.com" },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/logo.png",
    other: [{ rel: "manifest", url: "/site.webmanifest" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#f9f9fc] text-[#1a1c1e] antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-orange-500 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-bold">Skip to main content</a>
        <Script id="org-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Brisks Estimation",
            url: "https://brisksestimation.com",
            logo: "https://brisksestimation.com/logo.png",
            description: "Professional construction estimating services for contractors, developers, and architects nationwide.",
            contactPoint: [
              { "@type": "ContactPoint", telephone: "+1-540-600-4900", contactType: "sales", email: "info@brisksestimation.com" },
            ],
            sameAs: ["https://facebook.com/brisksestimation", "https://linkedin.com/company/brisksestimation"],
          }),
        }} />
        <Script id="website-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Brisks Estimation",
            url: "https://brisksestimation.com",
            potentialAction: {
              "@type": "SearchAction",
              target: { "@type": "EntryPoint", urlTemplate: "https://brisksestimation.com/?s={search_term_string}" },
              "query-input": "required name=search_term_string",
            },
          }),
        }} />
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
