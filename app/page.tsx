import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { ArrowRight, CheckCircle2, Clock3, FileText, ShieldCheck, Sparkles, Zap, HardHat, Wrench, PaintBucket, TreePine, Users, DollarSign, Star, ChevronDown } from "lucide-react";
import LeadFormClient from "@/components/site/LeadForm";

export const metadata: Metadata = {
  title: "Professional Construction Estimating Services | Brisks Estimation",
  description:
    "Brisks Estimation provides accurate construction cost estimating, bid preparation, and takeoff services for contractors, developers, and architects nationwide. 5,500+ projects delivered. 96% accuracy.",
  alternates: { canonical: "https://brisksestimation.com" },
  openGraph: {
    title: "Brisks Estimation | Construction Estimating Services",
    description:
      "Professional construction estimating services for contractors, architects, and developers. Residential, commercial & civil projects.",
    url: "https://brisksestimation.com",
  },
};

const stats = [
  { value: "3,500+", label: "Projects Completed" },
  { value: "96%", label: "Accuracy Guaranteed" },
  { value: "24-48h", label: "Fast Turnaround" },
  { value: "All 50", label: "States Covered" },
];

const serviceCards = [
  { title: "Cost Estimating", text: "Detailed line-item cost analysis for every trade and project type.", icon: DollarSign },
  { title: "Construction Takeoff", text: "Precise material and quantity takeoffs from your drawings.", icon: FileText },
  { title: "Preliminary Estimate", text: "Conceptual and budget estimates for early project planning.", icon: Sparkles },
  { title: "BIM Estimating", text: "Model-based quantity surveys from Revit and BIM models.", icon: Zap },
  { title: "Residential", text: "Single family to multifamily construction estimates.", icon: HardHat },
  { title: "Commercial", text: "Office, retail, hospitality, and mixed-use estimates.", icon: Wrench },
];

const tradeSections = [
  { icon: Wrench, title: "MEP", desc: "Mechanical, Electrical & Plumbing systems estimating.", color: "bg-cyan-100 text-cyan-700" },
  { icon: HardHat, title: "Structure", desc: "Concrete, masonry, steel, lumber and structural systems.", color: "bg-amber-100 text-amber-700" },
  { icon: PaintBucket, title: "Finishes", desc: "Drywall, flooring, painting, millwork and finishes.", color: "bg-purple-100 text-purple-700" },
  { icon: TreePine, title: "Site", desc: "Sitework, landscaping, fireproofing and moisture protection.", color: "bg-green-100 text-green-700" },
];

const testimonials = [
  { quote: "Brisks Estimation saved our hide on a $4M commercial warehouse bid. Turnaround was under 36 hours, the numbers were dead-on.", author: "Marcus T.", role: "General Contractor, BuildRight LLC", initial: "M", color: "bg-blue-600" },
  { quote: "After the first takeoff came back at 97% of our actual cost, I was sold. We now use Brisks for every bid.", author: "Sarah K.", role: "Project Manager, Apex Construction", initial: "S", color: "bg-teal-600" },
  { quote: "The MEP estimates are incredibly detailed. They break out labor hours by trade, which is exactly what I need.", author: "Diego R.", role: "MEP Subcontractor, PrecisionMEP", initial: "D", color: "bg-cyan-600" },
];

const faqs = [
  { q: "What are your payment terms?", a: "Our standard terms are 50% payment upon approval and 50% payment before final submission of the estimate package." },
  { q: "Do you offer a refund policy?", a: "We provide a refund policy for verified quantity errors in takeoff based on drawings provided by the client." },
  { q: "How fast can you deliver an estimate?", a: "Most estimates are delivered within 24-48 hours. Complex multi-trade projects may take slightly longer, and we'll confirm the timeline upfront." },
  { q: "What files should I send for an accurate estimate?", a: "Please provide scaled PDF drawings, specifications, addenda, and clear scope requirements so we can prepare a complete estimate." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Brisks Estimation",
  description: "Professional construction estimating services for residential, commercial, and civil projects nationwide.",
  url: "https://brisksestimation.com",
  email: "info@brisksestimation.com",
  logo: "https://brisksestimation.com/logo.png",
  serviceType: ["Construction Estimating", "Bid Preparation", "Quantity Takeoff", "Cost Consulting", "MEP Estimating", "Drywall Takeoff"],
  areaServed: { "@type": "Country", name: "United States" },
};

export default function HomePage() {
  return (
    <main>
      <Script id="local-business-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Script id="faq-jsonld" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        })}
      </Script>

      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center bg-hero-gradient overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(252,170,70,0.15) 0%, transparent 70%)" }} />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pt-28 pb-20">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-white/90">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
                Trusted by 1,000+ Contractors Nationwide
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] text-white md:text-5xl lg:text-6xl">
                Precision Construction <br />
                <span className="text-orange-400">Estimates.</span>{" "}
                <span className="text-gray-300">Delivered Fast.</span>
              </h1>
              <p className="mt-5 max-w-xl text-[17px] leading-8 text-gray-300">
                We deliver detailed, CSI-formatted cost estimates in{" "}
                <strong className="text-white font-semibold">24-48 hours</strong>{" "}
                so you win more bids, cut pre-construction costs, and never miss a deadline. All 50 states. All trades.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-8 py-4 text-[14px] font-bold text-white hover:bg-orange-600 transition-colors">
                  <FileText size={16} /> Get Your Estimate Now
                </Link>
                <a href="tel:+15406004900" className="inline-flex items-center justify-center rounded-xl border-2 border-white/30 px-8 py-4 text-[14px] font-semibold text-white hover:bg-white/10 transition-colors">
                  Call +1 (540) 600-4900
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-6">
                {stats.slice(0, 3).map((s) => (
                  <div key={s.label} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-green-400" />
                    <span className="text-sm text-gray-300 font-medium">{s.value} {s.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="mb-5">
                <p className="text-xs uppercase tracking-[0.25em] text-blue-200/80 mb-2">Quick Contact</p>
                <h2 className="font-bold text-xl text-white">Get a Free Quote</h2>
                <p className="text-sm text-blue-100/90 mt-1">Share your details and we'll respond within hours.</p>
              </div>
              <LeadFormClient variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 mx-auto -mt-12 w-[calc(100%-2rem)] max-w-[1200px] rounded-2xl bg-white py-6 shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
        <div className="grid grid-cols-2 gap-4 px-4 text-center md:grid-cols-4 md:px-10">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-black text-[#00263f]">{s.value}</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-[1200px] scroll-mt-32 px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="section-label">About Brisks</span>
            <h2 className="section-title mt-3 mb-4">Built for Fast, Reliable <span className="text-gradient-orange">Construction Estimating</span></h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We support contractors with accurate takeoffs, practical pricing, and responsive bid support so teams can pursue more work with confidence. Our portfolio includes residential, commercial, and civil construction estimates ranging from entry-level homes to multi-million dollar projects.
            </p>
            <ul className="space-y-3 mb-6">
              {["Professional estimators assigned per project type", "All deliverables organized under MasterFormat", "Color-coded markup plans with every estimate", "Senior estimator review before every deliverable", "All 50 states covered with zip code-level pricing"].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                  <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
            <Link href="/about" className="inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#003457] transition-colors">
              Learn More About Us <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[{ value: "5,500+", label: "Projects", sub: "Commercial, residential, industrial" }, { value: "96%", label: "Accuracy", sub: "Verified against real project costs" }, { value: "24-48h", label: "Turnaround", sub: "For most single & multi-trade" }, { value: "All 50", label: "States", sub: "With local zip-code pricing" }].map((stat) => (
              <div key={stat.label} className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-center">
                <p className="font-black text-[#00263f] text-2xl">{stat.value}</p>
                <p className="text-xs font-bold text-gray-700 mt-1">{stat.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-32 bg-gray-50 py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title mt-3 mb-4">Complete Construction Estimating Services</h2>
            <p className="text-gray-600 text-lg">We cover every stage of a construction project — from early feasibility and conceptual budgeting through detailed bid-ready estimates.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-lg transition-all duration-300">
                  <div className="h-11 w-11 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-4">
                    <Icon className="h-5 w-5 text-[#00263f]" />
                  </div>
                  <h3 className="font-bold text-[#00263f] text-lg mb-2">{card.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{card.text}</p>
                </article>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#00263f] px-8 py-3 text-[14px] font-semibold text-[#00263f] hover:bg-[#00263f] hover:text-white transition-colors">
              View All Services <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Trades */}
      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="section-label">Trade Coverage</span>
          <h2 className="section-title mt-3 mb-4">Construction Trades We Estimate</h2>
          <p className="text-gray-600 text-lg">From concrete foundations to rooftop finishes, we cover all CSI trades with precise material takeoffs, labor calculations, and cost analysis.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tradeSections.map((trade) => {
            const Icon = trade.icon;
            return (
              <Link key={trade.title} href="/trades" className="group block bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-lg transition-all duration-300">
                <div className={`h-12 w-12 rounded-xl ${trade.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-[#00263f] text-lg mb-2">{trade.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{trade.desc}</p>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-10">
          <Link href="/trades" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#00263f] px-8 py-3 text-[14px] font-semibold text-[#00263f] hover:bg-[#00263f] hover:text-white transition-colors">
            Browse All Trades <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-[#00263f] py-24 text-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-400 text-lg">Four steps from drawings to a completed estimate.</p>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <div className="hidden md:block absolute top-6 left-12 right-12 h-px bg-white/20" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10 relative">
              {[{ step: 1, title: "Send Your Plans", text: "Upload drawings in any format — PDF, DWG, Revit." }, { step: 2, title: "We Confirm Scope", text: "We review, identify what's needed, and confirm pricing within hours." }, { step: 3, title: "Takeoffs & Pricing", text: "Expert estimators complete takeoffs priced to your zip code." }, { step: 4, title: "Receive Estimate", text: "Excel in MasterFormat, color-coded plans, and PDF summary." }].map((item) => (
                <div key={item.step} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-orange-500 text-white font-bold text-xl flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-orange-500/30">
                    {item.step}
                  </div>
                  <h3 className="font-semibold text-white mb-2 text-sm">{item.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="section-label">Why Choose Us</span>
              <h2 className="section-title mt-3 mb-4">Why Contractors Choose <span className="text-gradient-orange">Brisks Estimation</span></h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We've completed 5,500+ projects across every construction type. Whether it's a single-trade takeoff or a complete multi-division estimate, our team delivers accurate numbers you can bid on with confidence.
              </p>
              <ul className="space-y-4 mb-8">
                {[{ icon: ShieldCheck, t: "Unmatched Accuracy", d: "We keep estimates tight, organized, and easy to review so you can bid with confidence." }, { icon: Clock3, t: "Saves Time and Money", d: "Outsourcing takeoffs reduces overhead and helps your team move faster on bids." }, { icon: Users, t: "Certified Estimators", d: "Your work is handled by estimators who understand construction scope, not generic data entry." }, { icon: DollarSign, t: "Cost-Effective", d: "Competitive pricing structures that work for one-off bids and repeat estimating needs." }].map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.t} className="flex gap-4">
                      <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#00263f]/10 text-[#00263f]">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h4 className="font-semibold text-[#00263f]">{item.t}</h4>
                        <p className="text-sm text-gray-500">{item.d}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
              <h3 className="font-bold text-[#00263f] text-xl mb-6 text-center">What Affects the Fee?</h3>
              <div className="space-y-4">
                {["Our estimating fee depends on project scope, plan count, and trade complexity.", "Shorter deadlines and complex assemblies may require higher fees.", "We review the drawings, confirm scope, then issue a fixed-price quote.", "Monthly packages reduce per-project cost for recurring workloads."].map((point, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#00263f]/10 flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4 text-[#00263f]" />
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{point}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-500">
                <ShieldCheck className="h-4 w-4 text-green-500" /> Fixed-price quotes, no hidden fees.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-32 mx-auto max-w-[1200px] px-6 py-24">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="section-label">Pricing</span>
          <h2 className="section-title mt-3 mb-4">Choose a Competitive Pricing Plan</h2>
          <p className="text-gray-600 text-lg">Clear, fixed pricing for one-off takeoffs, recurring estimating work, and monthly packages built around your bidding volume.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Single Trade Takeoff", subtitle: "Any type of project", price: "$200", features: ["Any single specific trade", "97% accuracy in takeoffs", "Immediate revisions", "24/7 email support"] },
            { title: "Residential / Commercial Estimate - GC", subtitle: "Starts from", price: "$500", features: ["Includes all trades of project", "97% accuracy in takeoffs", "Immediate revisions", "24/7 email support"], badge: "Most Popular" },
            { title: "Monthly Takeoff Package", subtitle: "Starts from", price: "$1,499", features: ["5-7 Plans a Month (Single Trade)", "3-5 Plans a Month (GC)", "Estimate in hours", "97% accuracy in takeoffs"], badge: "Best Value" },
          ].map((plan, i) => (
            <article key={plan.title} className={`relative bg-white border ${plan.badge ? "border-orange-300 ring-2 ring-orange-200" : "border-gray-200"} rounded-2xl p-7 flex flex-col hover:shadow-lg transition-all duration-300`}>
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-wider px-4 py-1 rounded-full">{plan.badge}</span>
              )}
              <p className="text-xs uppercase tracking-[0.25em] text-gray-400 mb-2">{plan.subtitle}</p>
              <h3 className="font-bold text-[#00263f] text-xl leading-tight">{plan.title}</h3>
              <div className="mt-4 mb-6 flex items-end gap-1">
                <span className="text-5xl font-black text-[#00263f]">{plan.price}</span>
                <span className="text-gray-400 pb-1">/mo</span>
              </div>
              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/pricing" className="mt-7 w-full justify-center inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-[14px] font-semibold text-white hover:bg-[#003457] transition-colors">
                Get Started <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/pricing" className="inline-flex items-center gap-2 text-[#885200] font-semibold hover:text-[#6d4100]">
            View Full Pricing Details <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="section-label">Client Reviews</span>
            <h2 className="section-title mt-3 mb-4">Trusted by Contractors <span className="text-gradient-orange">Nationwide</span></h2>
            <p className="text-gray-600">Real feedback from contractors who needed faster quotes, cleaner takeoffs, and fewer bid surprises.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <blockquote key={item.author} className="bg-white border border-gray-100 rounded-2xl p-7 flex flex-col gap-4 hover:shadow-md transition-shadow">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed flex-1">&ldquo;{item.quote}&rdquo;</p>
                <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
                  <div className={`h-10 w-10 rounded-full ${item.color} text-white font-bold text-sm flex items-center justify-center`}>{item.initial}</div>
                  <div>
                    <p className="font-semibold text-[#00263f] text-sm">{item.author}</p>
                    <p className="text-gray-500 text-xs">{item.role}</p>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/about#reviews" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#00263f] px-8 py-3 text-[14px] font-semibold text-[#00263f] hover:bg-[#00263f] hover:text-white transition-colors">
              See More Reviews <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">FAQ</span>
          <h2 className="section-title mt-3 mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600">Common questions related to estimate scope, payment, and delivery.</p>
        </div>
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq, idx) => (
            <details key={faq.q} className="group overflow-hidden rounded-xl border border-gray-200 bg-white">
              <summary className="flex w-full items-center justify-between px-6 py-5 text-left cursor-pointer list-none">
                <span className="text-lg font-semibold text-[#00263f]">{faq.q}</span>
                <ChevronDown className="h-5 w-5 text-gray-400 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="border-t border-gray-100 px-6 py-4 text-gray-600 text-sm">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-32 mx-auto max-w-[1200px] px-6 pb-24">
        <div className="grid lg:grid-cols-5 gap-8 overflow-hidden rounded-2xl bg-white border border-gray-200">
          <div className="lg:col-span-2 bg-[#00263f] px-8 py-10 text-white">
            <h2 className="text-3xl font-bold">Let's Work on Your Next Project</h2>
            <p className="mt-4 text-white/80 text-sm">Send your project details and scope so we can provide pricing and turnaround time.</p>
            <div className="mt-8 space-y-3 text-sm">
              <p className="flex items-center gap-2"><span className="font-semibold">Phone:</span> +1 (540) 600-4900</p>
              <p className="flex items-center gap-2"><span className="font-semibold">Email:</span> info@brisksestimation.com</p>
              <p className="mt-4 text-xs text-white/60">New York | Irving, TX | Sydney</p>
            </div>
          </div>
          <div className="lg:col-span-3 p-8">
            <LeadFormClient variant="contact" />
          </div>
        </div>
      </section>
    </main>
  );
}
