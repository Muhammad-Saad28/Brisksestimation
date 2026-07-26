import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Brisks Estimation",
  description:
    "Get in touch with Brisks Estimation. Call +1 (540) 600-4900, email info@brisksestimation.com, or visit our offices in New York and Irving, TX.",
  alternates: { canonical: "https://brisksestimation.com/contact" },
  openGraph: {
    title: "Contact Us | Brisks Estimation",
    description: "Reach out to our team for construction estimating inquiries.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
