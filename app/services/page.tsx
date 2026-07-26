"use client";
import Link from "next/link";
import { useState, useMemo } from "react";
import { ArrowRight, Search, FileText, Home, Building2, Factory, Box, Calculator, Zap, Users, CheckCircle2, ClipboardList, Leaf, TrendingUp, Layers, DollarSign, Lightbulb, Star } from "lucide-react";
import { ALL_PAGES_DATA } from "@/data/allPagesData";

const BY_METHOD_SLUGS = ["cost-estimating-services", "construction-takeoff", "preliminary-estimate", "blueprint-estimating", "bim-estimating-services", "budget-estimating"];
const BY_PROJECT_TYPE_SLUGS = ["commercial-estimating", "industrial-estimating", "green-building", "residential-estimating", "renovation-estimating"];
const SPECIALTY_SLUGS = ["freelance-estimating", "building-cost-estimating"];

const norm = (s: string) => s.replace(/-services$/, "").replace(/-estimating$/, "").replace(/-takeoff$/, "");
const matchesSlugs = (pageSlug: string, list: string[]) => list.some((s) => pageSlug === s || norm(pageSlug) === norm(s));

const QUICK_LINKS = [
  { title: "Cost Estimating", text: "Detailed line-item cost analysis", icon: Calculator, slug: "cost-estimating-services" },
  { title: "Construction Takeoff", text: "Material and quantity takeoffs", icon: ClipboardList, slug: "construction-takeoff" },
  { title: "Preliminary Estimate", text: "Conceptual and budget estimates", icon: TrendingUp, slug: "preliminary-estimate" },
  { title: "BIM Estimating", text: "Model-based quantity surveys", icon: Box, slug: "bim-estimating-services" },
  { title: "Residential", text: "Single family to multifamily", icon: Home, slug: "residential-estimating" },
  { title: "Commercial", text: "Office, retail, hospitality", icon: Building2, slug: "commercial-estimating" },
  { title: "Industrial", text: "Plants, facilities, process", icon: Factory, slug: "industrial-estimating" },
  { title: "Green Building", text: "LEED and sustainable projects", icon: Leaf, slug: "green-building" },
];

const TABS = [
  { key: "ALL", label: "All Services" },
  { key: "METHOD", label: "By Method" },
  { key: "PROJECT", label: "By Project Type" },
  { key: "SPECIALTY", label: "Specialty" },
];

export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("ALL");

  const allServices = useMemo(() => {
    const allSlugs = [...BY_METHOD_SLUGS, ...BY_PROJECT_TYPE_SLUGS, ...SPECIALTY_SLUGS];
    return ALL_PAGES_DATA.filter((page) => matchesSlugs(page.slug, allSlugs));
  }, []);

  const filteredServices = useMemo(() => {
    return allServices.filter((service) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q || service.hero.title.toLowerCase().includes(q) || service.hero.description.toLowerCase().includes(q);
      let matchesTab = true;
      if (activeTab === "METHOD") matchesTab = matchesSlugs(service.slug, BY_METHOD_SLUGS);
      if (activeTab === "PROJECT") matchesTab = matchesSlugs(service.slug, BY_PROJECT_TYPE_SLUGS);
      if (activeTab === "SPECIALTY") matchesTab = matchesSlugs(service.slug, SPECIALTY_SLUGS);
      return matchesSearch && matchesTab;
    });
  }, [allServices, searchQuery, activeTab]);

  const renderSection = (groupKey: string, groupTitle: string, groupDesc: string, slugList: string[]) => {
    if (activeTab !== "ALL" && activeTab !== groupKey) return null;
    const items = filteredServices.filter((s) => matchesSlugs(s.slug, slugList));
    if (items.length === 0) return null;

    return (
      <div key={groupKey} className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-7 w-7 rounded-lg bg-[#00263f]/10 flex items-center justify-center">
            <Layers className="h-3.5 w-3.5 text-[#00263f]" />
          </div>
          <div className="flex-1 flex justify-between items-center border-b border-gray-200 pb-2">
            <h2 className="font-semibold text-[#00263f] text-base">{groupTitle}</h2>
            <span className="text-[11px] font-semibold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">{items.length} services</span>
          </div>
        </div>
        {groupDesc && <p className="text-gray-500 text-sm mb-6 max-w-2xl">{groupDesc}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((service) => (
            <article key={service.slug} className="group bg-white border border-gray-200 rounded-2xl p-6 flex flex-col hover:border-gray-300 hover:shadow-lg transition-all duration-300">
              <div className="h-11 w-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-5">
                <FileText className="h-5 w-5 text-[#00263f]" />
              </div>
              <h3 className="font-bold text-[#00263f] text-base leading-snug mb-2">{service.hero.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1 line-clamp-3">{service.hero.description}</p>
              <ul className="space-y-1.5 mb-5">
                <li className="flex items-center gap-2 text-xs text-gray-600"><CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" /> 24-48h Turnaround</li>
                <li className="flex items-center gap-2 text-xs text-gray-600"><CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" /> 96% Accuracy Guaranteed</li>
              </ul>
              <Link
                href={`/services/${service.slug}`}
                aria-label={`View details for ${service.hero.title}`}
                className="inline-flex items-center justify-center w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#00263f] hover:bg-[#00263f] hover:text-white hover:border-[#00263f] transition-all duration-200"
              >
                View Service <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    );
  };

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 pt-32 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.18),transparent_34%),radial-gradient(circle_at_top_right,rgba(59,130,246,0.16),transparent_28%),linear-gradient(180deg,rgba(15,23,42,0.98),rgba(15,23,42,0.92))]" />
        <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />
        <div className="absolute -top-28 right-[-8rem] h-80 w-80 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-6rem] left-[-4rem] h-72 w-72 rounded-full bg-blue-500/15 blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-14 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-[0.24em] px-3 py-1.5 rounded-full mb-6 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                Full-Service Construction Estimating
              </span>
              <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6">
                Professional Estimating Services for <span className="text-orange-500">Every Project Type</span>
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
                From residential remodels to large-scale industrial plants, we provide accurate cost estimates, material takeoffs, and quantity surveys for every construction type.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white hover:bg-orange-600 transition-colors">
                  <FileText className="h-4 w-4" /> REQUEST YOUR ESTIMATE
                </Link>
                <a href="tel:+15406004900" className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                  CALL +1 (540) 600-4900
                </a>
              </div>
              <div className="grid sm:grid-cols-3 gap-3 max-w-2xl">
                {[{ icon: CheckCircle2, label: "96% accuracy", value: "Bid-ready numbers" }, { icon: Zap, label: "24-48 hours", value: "Fast turnaround" }, { icon: Users, label: "5,500+ projects", value: "Proven delivery" }].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                        <Icon className="h-5 w-5 text-orange-400" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{value}</p>
                        <p className="text-xs text-gray-400">{label}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-400">Popular services</p>
                  <h2 className="text-white font-semibold text-xl mt-1">What teams request most</h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-gray-300">{allServices.length} services</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {QUICK_LINKS.map((link) => {
                  const Icon = link.icon;
                  return (
                    <div key={link.slug} className="flex flex-col p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:bg-white/10 hover:border-white/20 hover:-translate-y-0.5 transition-all duration-300 group cursor-pointer">
                      <div className="h-11 w-11 rounded-xl bg-orange-500/10 border border-orange-400/20 flex items-center justify-center mb-3">
                        <Icon className="h-5 w-5 text-orange-400 group-hover:scale-110 transition-transform" />
                      </div>
                      <h3 className="font-semibold text-white text-sm mb-1">{link.title}</h3>
                      <p className="text-xs text-gray-300 leading-snug">{link.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/25 backdrop-blur-md">
          <div className="mx-auto max-w-[1200px] px-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-white/70 uppercase tracking-wider">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-400" /> 96% Accuracy Guaranteed</span>
              <span className="hidden md:block w-px h-4 bg-white/20" />
              <span className="flex items-center gap-2"><Zap className="h-4 w-4 text-orange-400" /> 24-48 Hour Turnaround</span>
              <span className="hidden md:block w-px h-4 bg-white/20" />
              <span className="flex items-center gap-2"><Users className="h-4 w-4 text-blue-400" /> 5,500+ Projects Completed</span>
              <span className="hidden md:block w-px h-4 bg-white/20" />
              <span className="flex items-center gap-2"><FileText className="h-4 w-4 text-gray-400" /> MasterFormat Excel Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Catalog */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold text-[#00263f] uppercase tracking-widest mb-3">WHAT WE OFFER</p>
            <h2 className="font-bold text-[#00263f] text-3xl md:text-4xl mb-4">Complete Construction Estimating Services</h2>
            <p className="text-gray-600 text-lg leading-relaxed">We cover every stage of a construction project — from early feasibility and conceptual budgeting through detailed bid-ready estimates.</p>
          </div>
          <div className="mb-12 rounded-[1.75rem] border border-gray-200 bg-gradient-to-br from-slate-50 to-white p-5 md:p-6 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
              <div>
                <p className="text-xs font-bold text-[#00263f] uppercase tracking-widest mb-2">FILTER SERVICES</p>
                <p className="text-sm text-gray-500">Find the exact trade, project type, or specialty you need.</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#00263f] text-white px-4 py-2 text-xs font-semibold self-start lg:self-auto">
                <Layers className="h-4 w-4" /> {filteredServices.length} services shown
              </div>
            </div>
            <div className="relative max-w-xl mb-5">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input type="text" placeholder="Search services, e.g. BIM, residential, takeoff…" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#00263f] focus:border-transparent text-gray-900 text-sm shadow-sm" />
            </div>
            <div className="flex flex-wrap gap-2">
              {TABS.map((tab) => (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${activeTab === tab.key ? "bg-[#00263f] text-white border-[#00263f]" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}>{tab.label}</button>
              ))}
            </div>
          </div>
          {renderSection("METHOD", "By Method", "Takeoff and estimating methodologies for any project stage.", BY_METHOD_SLUGS)}
          {renderSection("PROJECT", "By Project Type", "Sector-specific estimating for residential, commercial, and more.", BY_PROJECT_TYPE_SLUGS)}
          {renderSection("SPECIALTY", "Specialty", "Niche estimating services for specific technologies and approaches.", SPECIALTY_SLUGS)}
          {filteredServices.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
              <div className="h-14 w-14 rounded-2xl bg-[#00263f]/5 flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-[#00263f]" />
              </div>
              <h3 className="text-gray-900 font-semibold mb-2">No services found</h3>
              <p className="text-gray-500 text-sm">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-bold text-[#00263f] uppercase tracking-widest mb-3">WHY CHOOSE US</p>
              <h2 className="font-bold text-[#00263f] text-3xl md:text-4xl mb-6">Why Contractors Choose Brisks Estimation</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">We've completed 5,500+ projects across every construction type. Whether it's a single-trade takeoff or a complete multi-division estimate, our professional team delivers accurate numbers you can bid on with confidence.</p>
              <ul className="space-y-3 mb-8">
                {["Professional estimators assigned per project type", "All deliverables organized under MasterFormat or UniFormat", "Color-coded markup plans with every estimate", "Senior estimator review before every deliverable", "All 50 states covered with zip code-level pricing"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700"><CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" /> {item}</li>
                ))}
              </ul>
              <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003457] transition-colors">REQUEST AN ESTIMATE</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[{ icon: DollarSign, value: "5,500+", label: "Projects Completed", sub: "Across all construction types" }, { icon: CheckCircle2, value: "96%", label: "Accuracy Rate", sub: "Verified against real project costs" }, { icon: Zap, value: "24-48h", label: "Turnaround", sub: "For most single-trade scopes" }, { icon: Lightbulb, value: "All 50", label: "States Covered", sub: "With local zip-code pricing" }].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-10 w-10 rounded-xl bg-[#00263f]/5 flex items-center justify-center mx-auto mb-3"><Icon className="h-5 w-5 text-[#00263f]" /></div>
                    <p className="font-bold text-[#00263f] text-2xl">{stat.value}</p>
                    <p className="text-xs font-semibold text-gray-700 mt-1">{stat.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{stat.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-orange-500 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-bold text-white text-3xl md:text-4xl mb-4">Ready to Get Your Project Estimated?</h2>
          <p className="text-white/80 text-lg mb-8">Send us your drawings and we'll handle the rest. Accurate numbers. Fast turnaround. No shortcuts.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/pricing" className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold rounded-xl px-8 py-3.5 text-sm hover:bg-orange-50 transition-colors"><FileText className="h-4 w-4" /> GET YOUR ESTIMATE NOW</Link>
            <a href="tel:+15406004900" className="inline-flex items-center justify-center rounded-xl bg-white/20 border border-white/30 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/30 transition-colors">CALL +1 (540) 600-4900</a>
          </div>
        </div>
      </section>
    </main>
  );
}
