export interface PricingPlan {
  title: string;
  subtitle: string;
  price: string;
  unit: string;
  features: string[];
  badge?: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    title: "Single Trade Takeoff",
    subtitle: "Any type of project",
    price: "$200",
    unit: "/project",
    features: [
      "Any single specific trade",
      "Ensure at least 97% accuracy in takeoffs",
      "Immediate revisions",
      "24/7 email support",
      "Transparent pricing structure",
      "No hidden charges",
      "Free quote within 30 minutes",
    ],
  },
  {
    title: "Residential / Commercial Estimate - GC",
    subtitle: "Starts from",
    price: "$500",
    unit: "/project",
    features: [
      "Includes all trades of project",
      "Ensure at least 97% accuracy in takeoffs",
      "Immediate revisions",
      "24/7 email support",
      "Transparent pricing structure",
      "No hidden charges",
      "Free quote within 30 minutes",
    ],
    badge: "Most Popular",
  },
  {
    title: "Monthly Construction Takeoff Package",
    subtitle: "Starts from",
    price: "$1,499",
    unit: "/mo",
    features: [
      "5 to 7 Plans a Month (Single Trade)",
      "3 to 5 Plans a Month (GC)",
      "Estimate in hours instead of waiting days",
      "Ensure at least 97% accuracy in takeoffs",
      "Immediate revisions",
      "Transparent pricing structure",
    ],
  },
];

export const FEE_POINTS = [
  "Our estimating fee depends on project scope, plan count, and trade complexity.",
  "Shorter deadlines, complex assemblies, and larger projects may require higher fees.",
  "We review the drawings, confirm the scope, and then issue a fixed-price quote.",
  "If you have a recurring workload, a monthly package can reduce your per-project cost.",
];
