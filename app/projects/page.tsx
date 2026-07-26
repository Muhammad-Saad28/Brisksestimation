import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowDownToLine, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Sample Projects | Estimating Portfolio",
  description:
    "Download sample construction estimates and takeoffs. See the level of detail, organization, and formatting you can expect from Brisks Estimation.",
  alternates: { canonical: "https://brisksestimation.com/projects" },
  openGraph: { title: "Sample Projects | Brisks Estimation", description: "Browse our estimating portfolio and download samples." },
};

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

export default function ProjectsPage() {
  return (
    <main>
      <section className="py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 md:grid-cols-2">
          <div>
            <span className="rounded-full bg-[#ffdcbb] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#673d00]">Portfolio Overview</span>
            <h1 className="mt-5 text-5xl font-bold leading-tight text-[#00263f] md:text-6xl">Sample Estimate Library for Residential, Commercial, and Trade Scopes</h1>
            <p className="mt-5 text-[17px] leading-8 text-[#42474e]">Using your local sample files and the sample content model from rigidengg.com, this section showcases downloadable estimate examples by trade and category.</p>
            <Link href="/contact" className="fx-btn mt-8 inline-block rounded-xl bg-[#00263f] px-8 py-4 text-[14px] font-semibold text-white">Discuss Your Project</Link>
          </div>
          <div className="soft-card fx-hover-lift overflow-hidden rounded-xl bg-white p-2">
            <Image src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80" alt="Construction sample library" width={1200} height={800} className="h-[420px] w-full rounded-lg object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-wrap gap-3">
            <button className="fx-btn rounded-full bg-[#00263f] px-6 py-2 text-[14px] font-semibold text-white">All Samples</button>
            <button className="fx-btn rounded-full border-2 border-[#c2c7ce] px-6 py-2 text-[14px] font-semibold text-[#42474e]">MEP</button>
            <button className="fx-btn rounded-full border-2 border-[#c2c7ce] px-6 py-2 text-[14px] font-semibold text-[#42474e]">Structure</button>
            <button className="fx-btn rounded-full border-2 border-[#c2c7ce] px-6 py-2 text-[14px] font-semibold text-[#42474e]">Finishes</button>
            <button className="fx-btn rounded-full border-2 border-[#c2c7ce] px-6 py-2 text-[14px] font-semibold text-[#42474e]">Site</button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((item, index) => (
              <article
                key={item.id}
                className={`soft-card fx-hover-lift fx-fade-up ${index % 3 === 1 ? "fx-delay-1" : index % 3 === 2 ? "fx-delay-2" : ""} overflow-hidden rounded-xl bg-white`}
              >
                <Image src={item.image} alt={item.title} width={800} height={520} className="h-52 w-full object-cover" />
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#885200]">{item.kind}</p>
                  <h3 className="mt-3 text-3xl font-semibold text-[#00263f]">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-[#42474e]">{item.desc}</p>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <a
                      href={item.file}
                      className="fx-btn inline-flex items-center gap-2 rounded-lg bg-[#00263f] px-4 py-2 text-[12px] font-semibold text-white"
                      download
                    >
                      <ArrowDownToLine size={14} />
                      Download Sample
                    </a>
                    <ArrowRight size={16} className="text-[#00263f]" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button type="button" className="fx-btn rounded-xl border-2 border-[#00263f] px-8 py-3 text-[14px] font-semibold text-[#00263f]">View More Samples</button>
          </div>
        </div>
      </section>

      <section className="bg-[#00263f] py-24 text-white">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-5xl font-bold">Sample Coverage by Trade</h2>
          <p className="mx-auto mt-4 max-w-3xl text-white/75">These sample files reflect detailed trade-level takeoff deliverables used for bid planning and cost control.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {["MEP\nSample Set", "Structure\nSample Set", "Finishes\nSample Set", "Site\nSample Set"].map((metric, index) => (
              <div key={metric} className={`fx-hover-lift fx-fade-up ${index === 1 ? "fx-delay-1" : index >= 2 ? "fx-delay-2" : ""} rounded-xl border border-white/15 bg-[#0b3c5d] p-5`}>
                <p className="whitespace-pre-line text-3xl font-bold text-[#ffb869]">{metric}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 rounded-xl border border-white/20 bg-[#0b3c5d] p-6 text-left">
            <p className="text-[#ffdcbb]">&ldquo;Need a custom sample format? Share your preferred template and we can align your estimate deliverable format accordingly.&rdquo;</p>
            <p className="mt-2 text-[13px] font-semibold text-[#ffb869]">- Brisks Estimation Team</p>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-[1200px] rounded-2xl bg-white px-6 py-14 text-center soft-card">
          <h2 className="text-5xl font-bold text-[#00263f]">Ready to start your next project?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#42474e]">Send your plans and required trades to receive a detailed estimate package with clear quantities and cost breakdown.</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="fx-btn rounded-xl bg-[#00263f] px-10 py-4 text-[16px] font-semibold text-white">Request a Custom Quote</Link>
            <Link href="/services" className="fx-btn rounded-xl border-2 border-[#00263f] px-10 py-4 text-[16px] font-semibold text-[#00263f]">View Our Services</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
