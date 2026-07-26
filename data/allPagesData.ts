export interface PageHero {
  title: string;
  description: string;
  badges: string[];
}

export interface PageSection {
  heading: string;
  contentText: string;
}

export interface PageData {
  slug: string;
  hero: PageHero;
  sections: PageSection[];
}

import { SERVICES_MENU, TRADES_MENU } from "./menuData";

const serviceSlugs = new Set<string>();
SERVICES_MENU.forEach((col) => col.items.forEach((item) => serviceSlugs.add(item.slug)));

const tradeSlugs = new Set<string>();
TRADES_MENU.forEach((col) => col.items.forEach((item) => tradeSlugs.add(item.slug)));

const heroData: Record<string, { title: string; description: string }> = {
  // Services
  "cost-estimating-services": {
    title: "Cost Estimating Services",
    description: "Detailed line-item cost analysis for every trade and project type. We provide comprehensive cost estimates using RSMeans data and current market rates.",
  },
  "construction-takeoff": {
    title: "Construction Takeoff Services",
    description: "Precise material and quantity takeoffs from your drawings. We measure every item using digital takeoff software for accuracy.",
  },
  "preliminary-estimate": {
    title: "Preliminary Estimate Services",
    description: "Conceptual and budget estimates for early project planning. Get accurate preliminary numbers before committing to detailed design.",
  },
  "blueprint-estimating": {
    title: "Blueprint Estimating Services",
    description: "Professional blueprint reading and quantity extraction. We turn your construction drawings into accurate cost estimates.",
  },
  "bim-estimating-services": {
    title: "BIM Estimating Services",
    description: "Model-based quantity surveys from Revit and BIM models. Extract accurate quantities directly from your digital building models.",
  },
  "budget-estimating": {
    title: "Budget Estimating Services",
    description: "Early-stage budget estimates for project feasibility. Make informed decisions with reliable cost projections.",
  },
  "commercial-estimating": {
    title: "Commercial Estimating Services",
    description: "Office, retail, hospitality, and mixed-use construction estimates. Detailed cost analysis for commercial projects of all sizes.",
  },
  "industrial-estimating": {
    title: "Industrial Estimating Services",
    description: "Plants, facilities, process, and industrial construction estimates. Specialized estimating for complex industrial projects.",
  },
  "green-building": {
    title: "Green Building Estimating",
    description: "LEED and sustainable project estimating. Accurate cost data for green building materials and sustainable construction methods.",
  },
  "residential-estimating": {
    title: "Residential Estimating Services",
    description: "Single family to multifamily construction estimates. From custom homes to large residential developments.",
  },
  "renovation-estimating": {
    title: "Renovation Estimating Services",
    description: "Renovation and remodeling cost estimates. Accurate pricing for existing condition work and retrofits.",
  },
  "freelance-estimating": {
    title: "Freelance Estimating Services",
    description: "On-demand estimating support for busy contractors and freelancers. Get professional estimates when you need them.",
  },
  "building-cost-estimating": {
    title: "Building Cost Estimating",
    description: "Comprehensive building cost analysis for all construction types. Complete project cost estimation from foundation to finish.",
  },
  // Trades
  "mep-estimating": {
    title: "MEP Estimating Services",
    description: "Complete mechanical, electrical, and plumbing estimating for commercial and residential projects. All MEP divisions covered.",
  },
  "electrical-estimating": {
    title: "Electrical Estimating Services",
    description: "Power, lighting, low voltage, and electrical system estimating. Accurate takeoffs for Division 26 electrical scope.",
  },
  "mechanical-estimating": {
    title: "Mechanical Estimating Services",
    description: "HVAC, mechanical systems, and equipment estimating. Detailed takeoffs for all mechanical divisions.",
  },
  "plumbing-estimating": {
    title: "Plumbing Estimating Services",
    description: "Piping, fixtures, drainage, and plumbing system estimating. Complete Division 22 plumbing takeoffs.",
  },
  "hvac-estimating": {
    title: "HVAC Estimating Services",
    description: "Heating, ventilation, and air conditioning estimating. Equipment, ductwork, and controls takeoffs.",
  },
  "piping-estimating": {
    title: "Piping Estimating Services",
    description: "Industrial and commercial piping estimating. Process piping, utilities, and mechanical piping systems.",
  },
  "duct-estimating": {
    title: "Duct Estimating Services",
    description: "HVAC ductwork estimating for commercial and residential. Sheet metal, flex duct, and insulation takeoffs.",
  },
  "concrete-estimating": {
    title: "Concrete Estimating Services",
    description: "Foundations, slabs, structures, and concrete estimating. Complete Division 03 concrete takeoffs.",
  },
  "masonry-estimating": {
    title: "Masonry Estimating Services",
    description: "Brick, block, stone, and masonry estimating. Division 04 masonry takeoffs for all project types.",
  },
  "steel-estimating": {
    title: "Steel Estimating Services",
    description: "Structural steel, joists, and decking estimating. Division 05 steel fabrication and erection takeoffs.",
  },
  "metals-estimating": {
    title: "Metals Estimating Services",
    description: "Architectural and structural metals estimating. Railings, stairs, gratings, and miscellaneous metals.",
  },
  "rebar-estimating": {
    title: "Rebar Estimating Services",
    description: "Reinforcement steel estimating for concrete structures. Precise rebar takeoffs and bending schedules.",
  },
  "roofing-estimating": {
    title: "Roofing Estimating Services",
    description: "All roofing systems and materials estimating. Division 07 roofing takeoffs for commercial and residential.",
  },
  "lumber-estimating": {
    title: "Lumber Estimating Services",
    description: "Wood framing, trusses, and lumber estimating. Division 06 rough carpentry and wood framing takeoffs.",
  },
  "drywall-takeoff": {
    title: "Drywall Estimating Services",
    description: "Framing, gypsum, finishing, and drywall estimating. Division 09 drywall and metal framing takeoffs.",
  },
  "flooring-estimating": {
    title: "Flooring Estimating Services",
    description: "Tile, hardwood, LVP, carpet, and flooring estimating. Complete Division 09 flooring takeoffs.",
  },
  "painting-estimating": {
    title: "Painting Estimating Services",
    description: "Interior and exterior painting estimating. Division 09 painting and coating takeoffs.",
  },
  "millwork-estimating": {
    title: "Millwork Estimating Services",
    description: "Custom millwork, cabinetry, and architectural woodwork estimating. Division 06 finish carpentry takeoffs.",
  },
  "openings-estimating": {
    title: "Openings Estimating Services",
    description: "Doors, windows, hardware, and openings estimating. Division 08 openings takeoffs.",
  },
  "interior-and-exterior-finishes-estimating": {
    title: "Interior and Exterior Finishes Estimating",
    description: "Complete interior and exterior finish estimating. Division 09 finishes for all project types.",
  },
  "insulation-estimating": {
    title: "Insulation Estimating Services",
    description: "Thermal insulation, firestopping, and acoustical estimating. Division 07 insulation takeoffs.",
  },
  "sitework-estimating": {
    title: "Sitework Estimating Services",
    description: "Earthwork, utilities, civil, and sitework estimating. Division 31 sitework takeoffs.",
  },
  "landscaping-estimating": {
    title: "Landscaping Estimating Services",
    description: "Plants, hardscape, irrigation, and landscaping estimating. Division 32 landscaping takeoffs.",
  },
  "gutter-estimating": {
    title: "Gutter Estimating Services",
    description: "Commercial and residential gutter system estimating. Downspouts, gutters, and drainage takeoffs.",
  },
  "fireproofing-estimating": {
    title: "Fireproofing Estimating Services",
    description: "SFRM, intumescent coatings, and fireproofing estimating. Division 07 fireproofing takeoffs.",
  },
  "thermal-and-moisture-protection-estimating": {
    title: "Thermal and Moisture Protection Estimating",
    description: "Waterproofing, dampproofing, and moisture protection estimating. Division 07 thermal and moisture takeoffs.",
  },
};

const sectionsData: Record<string, { heading: string; contentText: string }[]> = {};

[...Object.keys(heroData)].forEach((slug) => {
  const hd = heroData[slug];
  sectionsData[slug] = [
    { heading: `Professional ${hd.title}`, contentText: hd.description },
    { heading: "96% Estimate Accuracy Guaranteed", contentText: "Our 96% accuracy rate is tracked against actual project costs. Contractors who've used our estimates follow their jobs and report back what actually came in." },
    { heading: "What's Included", contentText: "Full material and labor breakdowns, CSI-organized Excel deliverables, and color-coded markup plans with every estimate." },
    { heading: "Why Contractors Choose Brisks Estimation", contentText: "Trade-specific estimators, MasterFormat organization, senior review on every deliverable, and zip code-level pricing for all 50 states." },
    { heading: "Ready to Get Started?", contentText: "Send us your plans and we'll provide a detailed estimate within 24-48 hours. Accurate numbers. Fast turnaround. No shortcuts." },
  ];
});

export const ALL_PAGES_DATA: PageData[] = Object.entries(heroData).map(([slug, hero]) => ({
  slug,
  hero: { ...hero, badges: ["24-48h Turnaround", "96% Accuracy"] },
  sections: sectionsData[slug] || [],
}));

export function getPageDataBySlug(slug: string): PageData | undefined {
  return ALL_PAGES_DATA.find((p) => p.slug === slug);
}
