import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Quick Quote | Construction Estimate Request",
  description:
    "Request a construction cost estimate from Brisks Estimation. Fill out the form and get a fixed-price quote within 60 minutes. No obligation.",
  alternates: { canonical: "https://brisksestimation.com/get-estimate" },
  openGraph: {
    title: "Get a Quick Quote | Brisks Estimation",
    description: "Request a construction cost estimate. Get a quote within 60 minutes.",
  },
};

export default function GetEstimateLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
