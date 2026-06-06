"use client";

import { useMemo, useState } from "react";

const serviceItems = [
  {
    title: "Architectural Drawings",
    description:
      "Floor plans, elevations, sections, and permit-ready drawing packages for residential and commercial projects.",
    num: "01 / ARCHITECTURAL",
    category: "Architectural",
  },
  {
    title: "Interior Designing",
    description:
      "Interior layout planning and design refinement that supports approvals, build-outs, and client presentations.",
    num: "02 / ARCHITECTURAL",
    category: "Architectural",
  },
  {
    title: "3D Architectural Drawings",
    description:
      "3D visual studies and rendering-friendly drawings to help communicate design intent before construction.",
    num: "03 / ARCHITECTURAL",
    category: "Architectural",
  },
  {
    title: "Quantity Takeoff & Estimating",
    description:
      "Comprehensive, line-item material and labor takeoffs for all trades. We use RSMeans and localized historical data.",
    num: "04 / TRADE",
    category: "Trade",
  },
  {
    title: "Bidding & Cost Consulting",
    description:
      "Professional bid preparation, scope sheets, and subcontractor bid evaluation to help you price work accurately.",
    num: "05 / TRADE",
    category: "Trade",
  },
  {
    title: "CAD Conversion & Drafting",
    description:
      "Convert marked-up PDFs and sketches into clean CAD-ready documents for coordination and bidding.",
    num: "06 / TRADE",
    category: "Trade",
  },
  {
    title: "Floor Plan Redesign",
    description:
      "Refresh existing layouts to improve flow, code compliance, and presentation quality before a build or remodel.",
    num: "07 / ARCHITECTURAL",
    category: "Architectural",
  },
  {
    title: "Site Plan Drafting",
    description:
      "Clear site documentation for access, grading, utilities, and construction coordination.",
    num: "08 / ARCHITECTURAL",
    category: "Architectural",
  },
  {
    title: "Permit Drawing Sets",
    description:
      "Drawings prepared for permit review with the clarity needed for approvals and city submissions.",
    num: "09 / ARCHITECTURAL",
    category: "Architectural",
  },
  {
    title: "MEP Takeoff Support",
    description:
      "Dedicated estimating support for mechanical, electrical, and plumbing trade packages.",
    num: "10 / TRADE",
    category: "Trade",
  },
  {
    title: "Material Quantification",
    description:
      "Detailed material counts organized for procurement, cost control, and bid review.",
    num: "11 / TRADE",
    category: "Trade",
  },
  {
    title: "Bid Review Assistance",
    description:
      "Compare subcontractor scopes and pricing to reduce risk before bid submission.",
    num: "12 / TRADE",
    category: "Trade",
  },
];

export default function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<"All" | "Architectural" | "Trade">("All");
  const [showMore, setShowMore] = useState(false);

  const filteredServices = useMemo(
    () =>
      activeFilter === "All"
        ? serviceItems
        : serviceItems.filter((service) => service.category === activeFilter),
    [activeFilter]
  );

  const visibleServices = useMemo(
    () => filteredServices.slice(0, showMore ? filteredServices.length : 6),
    [filteredServices, showMore]
  );

  function handleFilterChange(filter: "All" | "Architectural" | "Trade") {
    setActiveFilter(filter);
    setShowMore(false);
  }

  return (
    <section id="services" className="relative scroll-mt-32 border-b border-slate-100 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="mb-10 max-w-3xl md:mb-14">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#fcaa46]/20 bg-[#fcaa46]/10 px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#fcaa46]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#885200]">Scope of Capabilities</span>
          </div>

          <h2 className="mb-6 max-w-2xl text-3xl font-bold leading-tight text-[#00263f] sm:text-4xl md:text-5xl">
            Core construction estimating and architectural drafting solutions.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-[#42474e] md:text-[17px] md:leading-8">
            We provide specialized estimating and drafting workflows designed to withstand close scrutiny by general contractors, developers, lenders, and design teams.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {(["All", "Architectural", "Trade"] as const).map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => handleFilterChange(filter)}
              className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-colors ${
                activeFilter === filter
                  ? "bg-[#00263f] text-white"
                  : "border border-[#c2c7ce] text-[#42474e] hover:border-[#00263f] hover:text-[#00263f]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {visibleServices.map((service) => (
            <article key={service.title} className="group overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-7 shadow-[0_12px_35px_rgba(0,0,0,0.06)] transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-6 flex items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#885200]">{service.num}</p>
                <span className="rounded-full bg-[#00263f]/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#00263f]">
                  {service.category}
                </span>
              </div>
              <h3 className="mb-3 text-2xl font-semibold text-[#00263f] transition-colors group-hover:text-[#885200]">{service.title}</h3>
              <p className="text-[#42474e]">{service.description}</p>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-[#fcaa46]/80 via-[#fcaa46]/20 to-transparent" />
            </article>
          ))}
        </div>

        {filteredServices.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowMore((current) => !current)}
              className="rounded-xl border-2 border-[#00263f] px-8 py-3 text-[14px] font-semibold text-[#00263f] transition-colors hover:bg-[#00263f] hover:text-white"
            >
              {showMore ? "Show Less" : "See More Services"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
