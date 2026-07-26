export interface Testimonial {
  name: string;
  title: string;
  company: string;
  stars: number;
  text: string;
  initial: string;
  color: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Marcus T.",
    title: "General Contractor",
    company: "BuildRight LLC, Texas",
    stars: 5,
    text: "Brisks Estimation saved our hide on a $4M commercial warehouse bid. Turnaround was under 36 hours, the numbers were dead-on, and the CSI format made it easy to present to the owner. We won the job.",
    initial: "M",
    color: "bg-blue-600",
  },
  {
    name: "Sarah K.",
    title: "Project Manager",
    company: "Apex Construction, New York",
    stars: 5,
    text: "I was skeptical about outsourcing estimates at first. After the first takeoff came back at 97% of our actual cost, I was sold. We now use Brisks for every bid. The free revision policy is a lifesaver.",
    initial: "S",
    color: "bg-teal-600",
  },
  {
    name: "Diego R.",
    title: "MEP Subcontractor",
    company: "PrecisionMEP, California",
    stars: 5,
    text: "The MEP estimates are incredibly detailed. They break out labor hours by trade, which is exactly what I need for my subs. Pricing is fair and the 24-hour option is worth every penny.",
    initial: "D",
    color: "bg-cyan-600",
  },
  {
    name: "Linda J.",
    title: "Residential Builder",
    company: "Craftsman Homes, Colorado",
    stars: 5,
    text: "As a custom home builder, accuracy matters. Brisks's lumber and framing takeoffs are spot-on even for complex roof lines. I've recommended them to every contractor I know.",
    initial: "L",
    color: "bg-indigo-600",
  },
  {
    name: "James O.",
    title: "Electrical Contractor",
    company: "Voltex Electric, Florida",
    stars: 5,
    text: "Fast, accurate, and professional. The electrical estimates include conduit routing assumptions and fixture schedules - things I have to manually add when I do them myself. Great value.",
    initial: "J",
    color: "bg-amber-600",
  },
  {
    name: "Priya N.",
    title: "Owner's Rep",
    company: "Meridian Development, Illinois",
    stars: 5,
    text: "We use Brisks for owner's budget validation before we bring GCs on board. Their estimates are consistently within 3% of contractor bids, which has improved our budget accuracy considerably.",
    initial: "P",
    color: "bg-purple-600",
  },
];
