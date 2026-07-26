"use client";
import Link from "next/link";
import { useState, useMemo } from "react";
import { ArrowRight, Search, FileText, CheckCircle2, Zap, Wrench, HardHat, PaintBucket, TreePine, Box, Users, DollarSign, Lightbulb } from "lucide-react";
import { ALL_PAGES_DATA } from "@/data/allPagesData";

const MEP_SLUGS = ["mep-estimating", "electrical-estimating", "mechanical-estimating", "plumbing-estimating", "hvac-estimating", "piping-estimating", "duct-estimating"];
const STRUCTURE_SLUGS = ["concrete-estimating", "masonry-estimating", "steel-estimating", "metals-estimating", "rebar-estimating", "roofing-estimating", "lumber-estimating"];
const FINISHES_SLUGS = ["drywall-takeoff", "flooring-estimating", "painting-estimating", "millwork-estimating", "openings-estimating", "interior-and-exterior-finishes-estimating", "insulation-estimating"];
const SITE_SLUGS = ["sitework-estimating", "landscaping-estimating", "gutter-estimating", "fireproofing-estimating", "thermal-and-moisture-protection-estimating"];

const norm = (s: string) => s.replace(/-services$/, "").replace(/-estimating$/, "").replace(/-takeoff$/, "");
const matchesSlugs = (pageSlug: string, list: string[]) => list.some((s) => pageSlug === s || norm(pageSlug) === norm(s));

const SECTIONS = [
  { key: "MEP", icon: Wrench, title: "MEP", desc: "Mechanical, Electrical & Plumbing systems estimating.", slugs: MEP_SLUGS },
  { key: "STRUCTURE", icon: HardHat, title: "Structure", desc: "Concrete, masonry, steel, lumber and structural systems.", slugs: STRUCTURE_SLUGS },
  { key: "FINISHES", icon: PaintBucket, title: "Finishes", desc: "Drywall, flooring, painting, millwork and finishes.", slugs: FINISHES_SLUGS },
  { key: "SITE", icon: TreePine, title: "Site", desc: "Sitework, landscaping, fireproofing and moisture protection.", slugs: SITE_SLUGS },
];

const TABS = [
  { key: "ALL", label: "All Trades", icon: Box },
  { key: "MEP", label: "MEP", icon: Wrench },
  { key: "STRUCTURE", label: "Structure", icon: HardHat },
  { key: "FINISHES", label: "Finishes", icon: PaintBucket },
  { key: "SITE", label: "Site", icon: TreePine },
];

const QUICK_LINKS = [
  { title: "MEP Estimating", text: "Mechanical, Electrical & Plumbing", icon: Wrench, slug: "mep-estimating" },
  { title: "Electrical Estimating", text: "Power, lighting, low voltage", icon: Zap, slug: "electrical-estimating" },
  { title: "Concrete Estimating", text: "Foundations, slabs, structures", icon: HardHat, slug: "concrete-estimating" },
  { title: "Drywall Takeoff", text: "Framing, gypsum, finishing", icon: Box, slug: "drywall-takeoff" },
  { title: "Roofing Estimating", text: "All roofing systems & materials", icon: Box, slug: "roofing-estimating" },
  { title: "Plumbing Estimating", text: "Piping, fixtures, drainage", icon: Box, slug: "plumbing-estimating" },
  { title: "Flooring Estimating", text: "Tile, hardwood, LVP, carpet", icon: PaintBucket, slug: "flooring-estimating" },
  { title: "Sitework Estimating", text: "Earthwork, utilities, civil", icon: TreePine, slug: "sitework-estimating" },
];

export default function TradesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("ALL");

  const allTrades = useMemo(() => {
    const allSlugs = [...MEP_SLUGS, ...STRUCTURE_SLUGS, ...FINISHES_SLUGS, ...SITE_SLUGS];
    return ALL_PAGES_DATA.filter((page) => matchesSlugs(page.slug, allSlugs));
  }, []);

  const filteredTrades = useMemo(() => {
    return allTrades.filter((trade) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = !q || trade.hero.title.toLowerCase().includes(q) || trade.hero.description.toLowerCase().includes(q);
      let matchesTab = true;
      if (activeTab === "MEP") matchesTab = matchesSlugs(trade.slug, MEP_SLUGS);
      if (activeTab === "STRUCTURE") matchesTab = matchesSlugs(trade.slug, STRUCTURE_SLUGS);
      if (activeTab === "FINISHES") matchesTab = matchesSlugs(trade.slug, FINISHES_SLUGS);
      if (activeTab === "SITE") matchesTab = matchesSlugs(trade.slug, SITE_SLUGS);
      return matchesSearch && matchesTab;
    });
  }, [allTrades, searchQuery, activeTab]);

  const renderSection = ({ key, icon: Icon, title, desc, slugs }: typeof SECTIONS[0]) => {
    if (activeTab !== "ALL" && activeTab !== key) return null;
    const items = filteredTrades.filter((t) => matchesSlugs(t.slug, slugs));
    if (items.length === 0) return null;
    return (
      <div key={key} className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-7 w-7 rounded-lg bg-[#00263f]/10 flex items-center justify-center"><Icon className="h-3.5 w-3.5 text-[#00263f]" /></div>
          <div className="flex-1 flex justify-between items-center border-b border-gray-200 pb-2">
            <h2 className="font-semibold text-[#00263f] text-base">{title}</h2>
            <span className="text-[11px] font-semibold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">{items.length} trades</span>
          </div>
        </div>
        {desc && <p className="text-gray-500 text-sm mb-6 max-w-2xl">{desc}</p>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((trade) => (
            <article key={trade.slug} className="group bg-white border border-gray-200 rounded-2xl p-6 flex flex-col hover:border-gray-300 hover:shadow-lg transition-all duration-300">
              <div className="h-11 w-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-5"><FileText className="h-5 w-5 text-[#00263f]" /></div>
              <h3 className="font-bold text-[#00263f] text-base leading-snug mb-2">{trade.hero.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1 line-clamp-3">{trade.hero.description}</p>
              <ul className="space-y-1.5 mb-5">
                <li className="flex items-center gap-2 text-xs text-gray-600"><CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" /> 24-48h Turnaround</li>
                <li className="flex items-center gap-2 text-xs text-gray-600"><CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" /> 96% Accuracy Guaranteed</li>
              </ul>
              <Link
                href={`/trades/${trade.slug}`}
                aria-label={`View details for ${trade.hero.title}`}
                className="inline-flex items-center justify-center w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#00263f] hover:bg-[#00263f] hover:text-white hover:border-[#00263f] transition-all duration-200"
              >
                View Trade <ArrowRight className="h-4 w-4 ml-1.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    );
  };

  return (
    <main>
      <section className="bg-[#00263f] pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10">
          <div className="grid lg:grid-cols-[1fr_420px] gap-14 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" /> All MasterFormat CSI Divisions
              </span>
              <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-[1.1] mb-6">Every Construction Trade. <span className="text-orange-500">One Estimating Team.</span></h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">From concrete foundations to rooftop finishes, we cover all CSI trades with precise material takeoffs, labor calculations, and cost analysis. All states. 24-48 hour turnaround.</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white hover:bg-orange-600 transition-colors"><FileText className="h-4 w-4" /> GET YOUR ESTIMATE NOW</Link>
                <a href="tel:+15406004900" className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors">CALL +1 (540) 600-4900</a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {QUICK_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <div key={link.slug} className="flex flex-col p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/25 transition-all group cursor-pointer">
                    <Icon className="h-5 w-5 text-orange-400 mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="font-semibold text-white text-sm mb-1">{link.title}</h3>
                    <p className="text-xs text-gray-400 leading-snug">{link.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-black/20 backdrop-blur-md">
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

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-bold text-[#00263f] uppercase tracking-widest mb-3">COMPLETE TRADE COVERAGE</p>
            <h2 className="font-bold text-[#00263f] text-3xl md:text-4xl mb-4">Construction Trades We Estimate</h2>
            <p className="text-gray-600 text-lg leading-relaxed">Every trade listed here comes with full material and labor takeoffs, CSI division organization, and Excel delivery.</p>
          </div>
          <div className="mb-12 space-y-5">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input type="text" placeholder="Search trades, e.g. drywall, roofing, MEP…" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#00263f] focus:border-transparent text-gray-900 text-sm" />
            </div>
            <div className="flex flex-wrap gap-2">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors border ${activeTab === tab.key ? "bg-[#00263f] text-white border-[#00263f]" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"}`}>
                    <Icon className="h-3.5 w-3.5" /> {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
          {SECTIONS.map(renderSection)}
          {filteredTrades.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-2xl border border-gray-100">
              <h3 className="text-gray-900 font-semibold mb-2">No trades found</h3>
              <p className="text-gray-500 text-sm">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-24 bg-gray-50 border-t border-gray-200">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-bold text-[#00263f] uppercase tracking-widest mb-3">ABOUT OUR TRADE COVERAGE</p>
              <h2 className="font-bold text-[#00263f] text-3xl md:text-4xl mb-6">Why Contractors Bring Every Trade to Brisks Estimation</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">Most estimating firms specialize — electrical or concrete or mechanical. That works fine until you're managing a project that touches six trades at once and you need consistent, coordinated estimates.</p>
              <ul className="space-y-3 mb-8">
                {["Trade-specific estimators, not one generalist doing everything", "All trades organized under MasterFormat or UniFormat structure", "Color-coded markup plans delivered with every estimate", "Senior estimator review before every deliverable goes out", "All 50 states covered with zip code-level pricing"].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700"><CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" /> {item}</li>
                ))}
              </ul>
              <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003457] transition-colors">REQUEST MULTI-TRADE ESTIMATE</Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[{ icon: DollarSign, value: "5,500+", label: "Projects Completed", sub: "Commercial, residential, industrial" }, { icon: CheckCircle2, value: "96%", label: "Accuracy Guaranteed", sub: "Across all trade types" }, { icon: Zap, value: "24-48h", label: "Turnaround Time", sub: "For most single & multi-trade" }, { icon: Lightbulb, value: "All 50", label: "States Covered", sub: "With local zip-code pricing" }].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm"><div className="h-10 w-10 rounded-xl bg-[#00263f]/5 flex items-center justify-center mx-auto mb-3"><Icon className="h-5 w-5 text-[#00263f]" /></div><p className="font-bold text-[#00263f] text-2xl">{stat.value}</p><p className="text-xs font-semibold text-gray-700 mt-1">{stat.label}</p><p className="text-xs text-gray-400 mt-0.5">{stat.sub}</p></div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#00263f]">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-bold text-white text-3xl md:text-4xl mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg">Four steps from drawings to a completed estimate.</p>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <div className="hidden md:block absolute top-6 left-12 right-12 h-px bg-white/20" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 relative">
              {[{ step: 1, title: "Send Your Drawings", text: "Upload plans in any format — PDF, DWG, DXF, Revit." }, { step: 2, title: "We Confirm Scope", text: "We identify which trades apply and confirm turnaround within hours." }, { step: 3, title: "Takeoffs & Pricing", text: "Trade-specific estimators complete detailed takeoffs priced to your zip." }, { step: 4, title: "Receive Deliverables", text: "Excel in MasterFormat, color-coded markup plans, and PDF summary." }].map((item) => (
                <div key={item.step} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-orange-500 text-white font-bold text-xl flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-orange-500/30">{item.step}</div>
                  <h3 className="font-semibold text-white mb-2 text-sm">{item.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-orange-500 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-bold text-white text-3xl md:text-4xl mb-4">Ready to Estimate Your Project Across Every Trade?</h2>
          <p className="text-white/80 text-lg mb-8">Send us your drawings and we'll handle the rest. Single trade or all divisions — accurate numbers, fast turnaround, no shortcuts.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/pricing" className="inline-flex items-center gap-2 bg-white text-orange-600 font-bold rounded-xl px-8 py-3.5 text-sm hover:bg-orange-50 transition-colors"><FileText className="h-4 w-4" /> GET YOUR ESTIMATE NOW</Link>
            <a href="tel:+15406004900" className="inline-flex items-center justify-center rounded-xl bg-white/20 border border-white/30 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/30 transition-colors">CALL +1 (540) 600-4900</a>
          </div>
        </div>
      </section>
    </main>
  );
}
