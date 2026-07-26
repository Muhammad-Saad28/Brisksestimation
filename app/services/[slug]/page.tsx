import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileText, Phone } from "lucide-react";
import { getPageDataBySlug } from "@/data/allPagesData";

const STATIC_SLUGS = [
  "cost-estimating-services", "construction-takeoff-services", "bim-estimating",
  "blueprint-estimating", "budget-estimating", "preliminary-estimate",
  "commercial-estimating", "residential-estimating", "industrial-estimating",
  "renovation-estimating", "green-building-estimating", "freelance-construction-estimating",
  "building-cost-estimating",
];

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const service = getPageDataBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.hero.title} | Brisks Estimation`,
    description: service.hero.description,
    alternates: { canonical: `https://brisksestimation.com/services/${slug}` },
    openGraph: { title: service.hero.title, description: service.hero.description },
  };
}

export function generateStaticParams() {
  return STATIC_SLUGS.map((slug) => ({ slug }));
}

export default async function ServiceDetailPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const service = getPageDataBySlug(slug);

  if (!service) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://brisksestimation.com" },
      { "@type": "ListItem", position: 2, name: "Services", item: "https://brisksestimation.com/services" },
      { "@type": "ListItem", position: 3, name: service.hero.title },
    ],
  };

  const title = service.hero?.title || slug;
  const shortTitle = title
    .replace(" Estimating Services", "")
    .replace(" Services", "")
    .replace(" Estimating", "");

  return (
    <main>
      <Script id="breadcrumb-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Script id="service-jsonld" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.hero.title,
          description: service.hero.description,
          provider: { "@type": "Organization", name: "Brisks Estimation" },
          areaServed: { "@type": "Country", name: "United States" },
        })}
      </Script>
      <section className="bg-[#00263f] pt-32 pb-16 md:pt-36 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(252,170,70,0.08),_transparent_50%)] pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10 grid lg:grid-cols-[1fr_380px] gap-12 items-start">
          <div className="text-left max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" /> Our Services
            </span>
            <h1 className="font-bold text-4xl md:text-5xl text-white leading-[1.1] mb-5">{title}</h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">{service.hero?.description}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              {service.hero?.badges?.map((badge: string, i: number) => (
                <span key={i} className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-white text-xs font-medium px-3 py-1.5 rounded-full">{badge}</span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/get-estimate" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-3.5 text-sm font-bold text-white hover:bg-orange-600 transition-all shadow-lg shadow-orange-600/20">
                <FileText className="h-4 w-4" /> Get {shortTitle} Estimate
              </Link>
              <a href="tel:+15406004900" className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold bg-white/10 text-white hover:bg-white/20 border border-white/20 transition-colors">
                <Phone className="h-4 w-4" /> +1 (540) 600-4900
              </a>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-7 flex flex-col gap-5 mt-4">
            <div>
              <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Fast Turnaround</p>
              <h2 className="text-white font-bold text-xl leading-snug mb-2">Get an accurate {shortTitle} estimate today</h2>
              <p className="text-gray-400 text-sm leading-relaxed">Upload your plans and get a detailed cost estimate back in 24-48 hours, priced for your exact zip code.</p>
            </div>
            <ul className="space-y-2 text-sm text-gray-300">
              {["96% Accuracy Guaranteed", "24-48 Hour Turnaround", "All 50 States Covered", "Excel + PDF Delivery", "Color-Coded Markup Plans"].map((item) => (
                <li key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-400 shrink-0" />{item}</li>
              ))}
            </ul>
            <Link href="/get-estimate" className="inline-flex items-center gap-2 justify-center rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white hover:bg-orange-600 transition-all w-full">
              Get Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-[#00263f]/95 border-y border-white/10">
        <div className="mx-auto max-w-[1200px] px-6 py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "5,500+", label: "Projects Completed" },
              { value: "96%", label: "Accuracy Guaranteed" },
              { value: "24-48h", label: "Turnaround Time" },
              { value: "All 50", label: "States Covered" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="py-16 md:py-24 bg-gray-50">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_280px] gap-10">
            <article className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-8 md:p-12 space-y-12">
                {service.sections.map((section: { heading: string; contentText: string }, i: number) => {
                  const cleaned = section.contentText?.replace(/\s{2,}/g, " ").trim();
                  if (!cleaned || cleaned.length < 20) return null;
                  return (
                    <section key={i} id={`section-${i}`} className="scroll-mt-28">
                      <h2 className="font-bold text-[#00263f] text-lg md:text-xl leading-tight mb-4 pb-3 border-b border-gray-100">{section.heading}</h2>
                      <div className="space-y-4">
                        {cleaned.split(/(?<=\.)(?=\s+[A-Z])/).map((para: string, pi: number) => {
                          const trimmed = para.trim();
                          if (trimmed.length < 20) return null;
                          return <p key={pi} className="text-gray-600 text-sm md:text-base leading-relaxed">{trimmed}</p>;
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            </article>
            <aside className="space-y-5 lg:sticky lg:top-28 self-start">
              <div className="bg-[#00263f] text-white rounded-2xl p-6 flex flex-col gap-4">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Ready to start?</p>
                <h3 className="font-semibold text-xl leading-tight mb-2">Get an accurate estimate today.</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-2">Upload your plans and we'll get a quote to you quickly.</p>
                <Link href="/get-estimate" className="inline-flex items-center gap-2 justify-center rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white hover:bg-orange-600 transition-all">Get Quote <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/services" className="inline-flex items-center justify-center w-full rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white/70 hover:text-white hover:border-white/30 transition-colors">← Back to Services</Link>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">On This Page</p>
                <nav className="space-y-0.5 max-h-80 overflow-y-auto">
                  {service.sections.filter((s: { heading: string; contentText: string }) => s.heading && s.contentText?.length > 20).map((s: { heading: string }, i: number) => (
                    <a key={i} href={`#section-${i}`} className="block text-xs text-gray-500 hover:text-[#00263f] py-1.5 border-l-2 border-transparent hover:border-orange-500 pl-3 transition-all leading-snug">{s.heading}</a>
                  ))}
                </nav>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-2xl p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-green-700 mb-4">Why Choose Us</p>
                <ul className="space-y-2.5">{[ "96% Accuracy Rate", "24-48h Fast Delivery", "All 50 States", "Excel + PDF + Plans", "Senior Review Every Order" ].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700"><CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />{item}</li>
                ))}</ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#00263f] text-center">
        <div className="mx-auto max-w-[1200px] px-6 max-w-3xl">
          <h2 className="font-bold text-white text-3xl md:text-4xl mb-4">Ready to get your {shortTitle} estimate?</h2>
          <p className="text-gray-400 text-lg mb-8">Send us your plans. Accurate numbers, 24-48 hour delivery. All 50 states.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/get-estimate" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-3.5 text-sm font-bold text-white hover:bg-orange-600 transition-all">
              <FileText className="h-4 w-4" /> Get Estimate Now
            </Link>
            <a href="tel:+15406004900" className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-colors">
              <Phone className="h-4 w-4" /> +1 (540) 600-4900
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
