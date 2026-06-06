import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL("https://brisksestimating.com"),
  title: {
    default: "BrisksEstimating LLC | Professional Construction Estimating Services",
    template: "%s | BrisksEstimating LLC",
  },
  description:
    "BrisksEstimating LLC provides accurate construction cost estimating, bid preparation, and architectural services for contractors, developers, and architects nationwide. 14+ years of experience.",
  keywords: [
    "construction estimating",
    "cost estimating services",
    "bid preparation",
    "construction takeoff",
    "architectural estimating",
    "electrical estimating",
    "plumbing estimating",
    "masonry estimating",
    "concrete estimating",
    "construction cost consulting",
    "BrisksEstimating",
  ],
  authors: [{ name: "BrisksEstimating LLC" }],
  creator: "BrisksEstimating LLC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://brisksestimating.com",
    siteName: "BrisksEstimating LLC",
    title: "BrisksEstimating LLC | Construction Estimating Services",
    description:
      "Professional construction estimating services for contractors, architects, and developers. Residential, commercial & civil projects.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BrisksEstimating LLC - Construction Estimating Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrisksEstimating LLC | Construction Estimating",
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
  alternates: { canonical: "https://brisksestimating.com" },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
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
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
