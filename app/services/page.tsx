import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Clock3, FileText, HandCoins } from "lucide-react";

const segments = [
  {
    tag: "Residential",
    title: "Residential Estimating Services",
    text: "Accurate takeoffs and cost estimates for custom homes, remodels, and multi-family projects so contractors can bid confidently.",
    points: ["New home takeoffs", "Remodeling and renovation estimates", "Multi-family residential projects"],
    cta: "Consult Residential Expert",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBF0uhW3Exoil5atB7o4txtGZSycH29gJMFb1gRk3Rx7KaWqNfEtD--IT_tkGsKQXJfAF8ah6nU60OkSPNMGrhmC6_Lfluo0o5MznIYfdm7JXV2L0o8O8BmRbMw3aWzrJ5Gh0wMVGT4IZXsXxcijGB5HpE3kdvbSBywPkuabww66qaZh7PlQdn1kqXtQ2hl9nZ7Q9ceDwBM8Wbwe9fIbC5gsGqbRLTG26Lk2d6NIhC38gnPpCWgZuhmNpjgJWGl1prJwgoiXVyuxPeO",
  },
  {
    tag: "Commercial",
    title: "Commercial Estimating Services",
    text: "Detailed construction estimation for offices, retail, and institutional projects with disciplined quantity takeoffs.",
    points: ["High-rise and mixed-use projects", "Retail build-outs and fit-outs", "Detailed MEP quantity takeoffs"],
    cta: "Request Commercial Bid",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3_-jNdEI95Bjc7Nam5xSZ888RGlTwIZeg2yraSUDcw2yCSgSGwGuTiTZ_GL_IHoh9AsNU3Zepw0BSDVMWsv2QJIxyoK5F1u3f9sov2hISHId-UYISBEBnlHbuO45zYJUg0BBX9Q0-Rgxip40bXt__qzZdv_KNrtBM3b92_YpoahTL8Btp8ibK9mjAFmZbJq1PjSgoJq2GWTaD844FsKUGhWEdmD8SUgm40klkv5QL0dNT8il5Z6mZ1k8es166x0hJjDvthUqTi8Oh",
  },
  {
    tag: "Industrial",
    title: "Industrial Estimating Services",
    text: "Specialized estimation support for warehouses, plants, structural steel, and heavy-duty industrial work scopes.",
    points: ["Logistics and distribution centers", "Manufacturing plant estimation", "Structural steel quantities"],
    cta: "Start Industrial Quote",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDsUm4CLvzj7RyUQKNjDLXmOplcj_ogcAA1xN03tzovcDNRp2zw8Wd4mJ1VZ56e4b2-NLNx5fxx9DywCs1XxAHISc2ZZvYKF2yhJfq3ClDDlsU40gF3BgOa4IDCdKS0is4EozjuUHG8MbMpJ_UCHdsrXHcvFWPJZiNOTNYLXq9_jX5rKpMc6IVmdImeZ4dWO__sLgEYXbR8yA1kTG_gPCxVMO0glsR7xBbpR9mO4htrnTBaOmkI4w3bbXhtENrenuppmhFvuuxiPwME",
  },
];

const architecturalTrades = [
  {
    title: "Architectural Drawings",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Interior Designing",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "2D Architectural Drawings",
    image:
      "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Exterior Designing",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "3D Architectural Drawings",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Urban Planning",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
  },
];

const estimatingTrades = [
  {
    title: "General Requirements",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Electrical",
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Masonry",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Demolition",
    image:
      "https://images.unsplash.com/photo-1628863353691-0071c8c1874c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Site Construction",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Plumbing",
    image:
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Metals",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Wood And Plastics",
    image:
      "https://images.unsplash.com/photo-1431576901776-e539bd916ba2?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Mechanical",
    image:
      "https://images.unsplash.com/photo-1581092583537-20d51b4b4f1b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Doors And Windows",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Concrete",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Interior And Exterior Finishes",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="blueprint-pattern bg-[#0b3c5d] px-6 py-24 text-center text-white md:py-28">
        <h1 className="mx-auto max-w-4xl text-5xl font-bold md:text-6xl">Construction Estimating & Architectural Services</h1>
        <p className="mx-auto mt-4 max-w-3xl text-[18px] text-[#7fa7cd]">
          Brisks Estimation delivers professional takeoff and bid support services for contractors,
          developers, engineers, and architects nationwide.
        </p>
      </section>

      {segments.map((segment, idx) => (
        <section key={segment.title} className={idx === 1 ? "bg-[#f3f3f6] py-24" : "py-24"}>
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 md:grid-cols-2">
            <div className={`${idx === 1 ? "order-1" : "order-2 md:order-1"} fx-fade-up`}>
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#885200]">{segment.tag}</span>
              <h2 className="mt-3 text-5xl font-bold text-[#00263f]">{segment.title}</h2>
              <p className="mt-4 text-[16px] leading-7 text-[#42474e]">{segment.text}</p>
              <ul className="mt-6 space-y-3">
                {segment.points.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[16px] text-[#1a1c1e]">
                    <CheckCircle2 size={18} className="text-[#fcaa46]" /> {item}
                  </li>
                ))}
              </ul>
              <button type="button" className="fx-btn mt-8 rounded-xl bg-[#00263f] px-8 py-3 text-[14px] font-semibold text-white shadow-md">
                {segment.cta}
              </button>
            </div>
            <div className={idx === 1 ? "order-2" : "order-1 md:order-2"}>
              <div className="soft-card fx-hover-lift overflow-hidden rounded-xl bg-white p-2">
                <Image src={segment.image} alt={segment.title} width={1200} height={800} className="h-[360px] w-full rounded-lg object-cover md:h-[420px]" />
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-[#f3f3f6] py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#885200]">
              Trades We DO
            </span>
            <h2 className="mt-2 text-5xl font-bold text-[#00263f]">Architectural Trades</h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {architecturalTrades.map((trade, index) => (
              <article key={trade.title} className={`soft-card fx-hover-lift fx-fade-up ${index % 3 === 1 ? "fx-delay-1" : index % 3 === 2 ? "fx-delay-2" : ""} overflow-hidden rounded-xl bg-white`}>
                <Image
                  src={trade.image}
                  alt={trade.title}
                  width={1200}
                  height={800}
                  className="h-52 w-full object-cover"
                />
                <div className="px-5 py-4">
                  <h3 className="text-2xl font-semibold text-[#00263f]">{trade.title}</h3>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-20 text-center">
            <h2 className="text-5xl font-bold text-[#00263f]">Estimating Trades</h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {estimatingTrades.map((trade, index) => (
              <article key={trade.title} className={`soft-card fx-hover-lift fx-fade-up ${index % 3 === 1 ? "fx-delay-1" : index % 3 === 2 ? "fx-delay-2" : ""} overflow-hidden rounded-xl bg-white`}>
                <Image
                  src={trade.image}
                  alt={trade.title}
                  width={1200}
                  height={800}
                  className="h-52 w-full object-cover"
                />
                <div className="px-5 py-4">
                  <h3 className="text-2xl font-semibold text-[#00263f]">{trade.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#00263f] py-24 text-white">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#ffb869]">Trades We Cover</span>
          <h2 className="mt-2 text-5xl font-bold">Specialized Trade Estimations</h2>
          <p className="mx-auto mt-4 max-w-3xl text-white/75">From early conceptual budgets to detailed quantity takeoffs, we support all major CSI divisions.</p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[{t:"Electrical",d:"Complete electrical takeoffs including fixtures, branch devices, and distribution.",i:<HandCoins size={20} />},{t:"Plumbing & HVAC",d:"Comprehensive mechanical system quantities and cost planning.",i:<Clock3 size={20} />},{t:"Masonry & Concrete",d:"Detailed quantity takeoffs for structural and architectural components.",i:<FileText size={20} />}].map((card, index)=>(
              <article key={card.t} className={`fx-hover-lift fx-fade-up ${index === 1 ? "fx-delay-1" : index === 2 ? "fx-delay-2" : ""} rounded-xl border border-white/15 bg-[#0b3c5d] p-7 text-left`}>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#fcaa46] text-[#6d4100]">{card.i}</span>
                <h3 className="mt-4 text-3xl font-semibold">{card.t}</h3>
                <p className="mt-3 text-white/75">{card.d}</p>
                <Link href="/contact" className="fx-btn mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-[#ffdcbb]">Learn More <ArrowRight size={14} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-[1200px] px-6 text-center">
          <h2 className="text-5xl font-bold text-[#00263f]">Why Choose Brisks Estimation</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {[{t:"14+ Years Experience",d:"Serving construction professionals nationwide.",i:<Clock3 size={18} />},{t:"98% Quantity Accuracy",d:"Detailed and disciplined takeoff process.",i:<CheckCircle2 size={18} />},{t:"All CSI Divisions",d:"Estimates across residential, commercial, and civil scopes.",i:<FileText size={18} />},{t:"Competitive Service Rates",d:"Professional quality at practical pricing.",i:<HandCoins size={18} />}].map((item)=>(
              <article key={item.t} className="text-center">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#fcaa46] text-[#6d4100]">{item.i}</span>
                <h3 className="mt-4 text-2xl font-semibold text-[#00263f]">{item.t}</h3>
                <p className="mt-2 text-[#42474e]">{item.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#eeedf1] py-24">
        <div className="mx-auto max-w-[1000px] px-6 text-center">
          <h2 className="text-5xl font-bold text-[#00263f]">Ready to get started?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#42474e]">Share your project drawings and scope with us. We will provide a detailed quote with service fee and turnaround time.</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="fx-btn rounded-xl bg-[#00263f] px-10 py-4 text-[16px] font-semibold text-white">Request a Custom Quote</Link>
            <Link href="/projects" className="fx-btn rounded-xl border-2 border-[#00263f] px-10 py-4 text-[16px] font-semibold text-[#00263f]">View Our Portfolio</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
