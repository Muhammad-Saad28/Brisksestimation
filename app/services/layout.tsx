import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Construction Estimating Services | Brisks Estimation",
  description:
    "Browse our complete range of professional construction estimating services — cost estimating, takeoffs, MEP, structural, finishes, and more. All 50 states covered.",
  alternates: { canonical: "https://brisksestimation.com/services" },
  openGraph: {
    title: "Construction Estimating Services | Brisks Estimation",
    description: "Professional construction estimating services for every trade and project type.",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
