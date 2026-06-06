"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowDownToLine } from "lucide-react";

type SampleProject = {
  id: string;
  kind: string;
  title: string;
  desc: string;
  file: string;
  image: string;
};

const projects: SampleProject[] = [
  {
    id: "mep-full",
    kind: "MEP",
    title: "MEP Full Sample",
    desc: "Complete MEP estimating sample covering Mechanical, Electrical, and Plumbing divisions.",
    file: "/Samples/MEP-SAMPLE.xlsx",
    image: "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "mechanical",
    kind: "MEP",
    title: "Mechanical Sample",
    desc: "Detailed mechanical systems takeoff for commercial building construction.",
    file: "/Samples/Mechanical-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "hvac",
    kind: "MEP",
    title: "HVAC Sample",
    desc: "HVAC equipment and distribution takeoff sample spreadsheet.",
    file: "/Samples/HVAC-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "electrical",
    kind: "MEP",
    title: "Electrical Sample",
    desc: "Division 26 electrical estimating sample for commercial projects.",
    file: "/Samples/Electrical-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "plumbing",
    kind: "MEP",
    title: "Plumbing Sample",
    desc: "Comprehensive plumbing takeoff covering fixtures, piping, and equipment.",
    file: "/Samples/Plumbing-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "concrete",
    kind: "Structure",
    title: "Concrete Sample",
    desc: "Division 03 concrete estimating sample for foundations and vertical structures.",
    file: "/Samples/Concrete-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "masonry",
    kind: "Structure",
    title: "Masonry Sample",
    desc: "Division 04 masonry takeoff including brick, block, and stone work.",
    file: "/Samples/Masonry-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "lumber",
    kind: "Structure",
    title: "Lumber Sample",
    desc: "Wood framing and lumber takeoff for residential and commercial projects.",
    file: "/Samples/LUMBER-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "drywall",
    kind: "Finishes",
    title: "Drywall Sample",
    desc: "Division 09 drywall and metal framing takeoff sample.",
    file: "/Samples/Drywall-sample.xlsx",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "flooring",
    kind: "Finishes",
    title: "Flooring Sample",
    desc: "Commercial flooring takeoff including carpet, tile, and resilient finishes.",
    file: "/Samples/Flooring-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "painting",
    kind: "Finishes",
    title: "Painting Sample",
    desc: "Interior and exterior painting and wall covering takeoff.",
    file: "/Samples/Paint-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "millwork",
    kind: "Finishes",
    title: "Millwork Sample",
    desc: "Custom millwork, cabinetry, and architectural woodwork estimating.",
    file: "/Samples/Mill-work-sample.xlsx",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "roofing",
    kind: "Site",
    title: "Roofing Sample",
    desc: "Division 07 roofing takeoff including shingles, EPDM, and metal roofing.",
    file: "/Samples/ROOFING-SAMPLE.xlsx",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "insulation",
    kind: "Site",
    title: "Insulation Sample",
    desc: "Building insulation takeoff covering batt, blown-in, and spray foam.",
    file: "/Samples/Insulation-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "exterior",
    kind: "Site",
    title: "Exterior Sample",
    desc: "Exterior finishes and building envelope estimating sample.",
    file: "/Samples/Exterior-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "sitework",
    kind: "Site",
    title: "Sitework Sample",
    desc: "Division 31 sitework, grading, and earthwork estimating sample.",
    file: "/Samples/Sitework-Sample.xlsx",
    image: "https://images.unsplash.com/photo-1628863353691-0071c8c1874c?auto=format&fit=crop&w=1200&q=80",
  },
];

const filters = ["All Samples", "MEP", "Structure", "Finishes", "Site"] as const;

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All Samples");
  const [showMore, setShowMore] = useState(false);

  const filteredProjects = useMemo(
    () => (activeFilter === "All Samples" ? projects : projects.filter((project) => project.kind === activeFilter)),
    [activeFilter]
  );

  const visibleProjects = showMore ? filteredProjects : filteredProjects.slice(0, 6);

  function handleFilterChange(filter: (typeof filters)[number]) {
    setActiveFilter(filter);
    setShowMore(false);
  }

  return (
    <section id="projects" className="scroll-mt-32 bg-[#f3f3f6] py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="text-center">
          <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#885200]">Project Samples</span>
          <h2 className="mt-2 text-4xl font-bold text-[#00263f] md:text-5xl">Sample Project Library</h2>
          <p className="mx-auto mt-4 max-w-3xl text-[16px] leading-7 text-[#42474e]">
            Browse the sample estimate library by trade group, with only six cards visible at a time until you choose to see more.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => handleFilterChange(filter)}
              className={`rounded-full px-6 py-2 text-[14px] font-semibold transition-colors ${
                activeFilter === filter
                  ? "bg-[#00263f] text-white"
                  : "border-2 border-[#c2c7ce] text-[#42474e]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((item, index) => (
            <article
              key={item.id}
              className={`soft-card overflow-hidden rounded-xl bg-white transition-transform hover:-translate-y-1 ${index % 3 === 1 ? "" : ""}`}
            >
              <Image src={item.image} alt={item.title} width={800} height={520} className="h-52 w-full object-cover" />
              <div className="p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#885200]">{item.kind}</p>
                <h3 className="mt-3 text-2xl font-semibold text-[#00263f]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-[#42474e]">{item.desc}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <a
                    href={item.file}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#00263f] px-4 py-2 text-[12px] font-semibold text-white"
                    download
                  >
                    <ArrowDownToLine size={14} />
                    Download Sample
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowMore((current) => !current)}
            className="rounded-xl border-2 border-[#00263f] px-8 py-3 text-[14px] font-semibold text-[#00263f]"
          >
            {showMore ? "Show Less" : "See More Samples"}
          </button>
        </div>
      </div>
    </section>
  );
}