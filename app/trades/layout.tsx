import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Construction Trades Estimating | Brisks Estimation",
  description:
    "Specialized estimating for every construction trade — MEP, structural, finishes, and site work. Accurate trade-specific cost estimates delivered in 24-48 hours.",
  alternates: { canonical: "https://brisksestimation.com/trades" },
  openGraph: {
    title: "Construction Trades Estimating | Brisks Estimation",
    description: "Accurate trade-specific cost estimates delivered in 24-48 hours.",
  },
};

export default function TradesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
